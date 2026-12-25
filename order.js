const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 8080;

const ALLOWED_ORIGINS = new Set([
  'https://trivestore.in',
  'https://www.trivestore.in',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'http://localhost:8080',
  'http://127.0.0.1:8080'
]);
app.set('trust proxy', 1);
app.use(cors({
  origin(origin, callback) {
    callback(null, !origin || ALLOWED_ORIGINS.has(origin));
  }
}));
app.use(express.json({ limit: '128kb' }));

const rateBuckets = new Map();
function rateLimit(max, windowMs) {
  return (req, res, next) => {
    const now = Date.now();
    const key = `${req.ip || req.socket?.remoteAddress || 'unknown'}:${req.path}`;
    const bucket = (rateBuckets.get(key) || []).filter(ts => now - ts < windowMs);
    if (bucket.length >= max) {
      res.set('Retry-After', String(Math.ceil(windowMs / 1000)));
      return res.status(429).json({ success: false, error: 'Too many requests. Please try again shortly.' });
    }
    bucket.push(now);
    rateBuckets.set(key, bucket);
    if (rateBuckets.size > 10000) {
      for (const [bucketKey, timestamps] of rateBuckets) {
        if (!timestamps.some(ts => now - ts < windowMs)) rateBuckets.delete(bucketKey);
      }
    }
    next();
  };
}
const orderRateLimit = rateLimit(30, 10 * 60 * 1000);
const adminRateLimit = rateLimit(60, 10 * 60 * 1000);

function cleanText(value, maxLength) {
  return String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}
function cleanOrderId(value) {
  const id = cleanText(value, 64);
  return /^[A-Za-z0-9_-]+$/.test(id) ? id : '';
}
function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ''));
}
function validPaymentRef(paymentMode, utr) {
  const mode = String(paymentMode || '').toUpperCase();
  const ref = String(utr || '').trim();
  return mode === 'COD' || ref.toUpperCase() === 'COD' || /^\d{12}$/.test(ref) ||
    /^PAYU:[A-Za-z0-9_-]{1,80}$/.test(ref) || ref === '' || ref.toUpperCase() === 'UPI_PENDING';
}
function validateOrderBasics(customer, address) {
  if (!customer || typeof customer !== 'object' || !address || typeof address !== 'object') {
    return 'Customer name, phone, and address are required.';
  }
  customer.name = cleanText(customer.name, 100);
  customer.phone = cleanText(customer.phone, 20);
  customer.email = cleanText(customer.email, 120);
  if (customer.email && !validEmail(customer.email)) customer.email = '';
  address.street = cleanText(address.street, 240);
  address.city = cleanText(address.city, 80);
  address.state = cleanText(address.state, 80);
  address.pincode = cleanText(address.pincode, 12);
  const phoneDigits = customer.phone.replace(/\D/g, '').slice(-10);
  if (!customer.name || phoneDigits.length !== 10 || !address.city) {
    return 'Customer name, valid phone, and address city are required.';
  }
  customer.phone = phoneDigits;
  return '';
}
function validateItems(items) {
  if (items === undefined) return '';
  if (!Array.isArray(items) || items.length > 20) return 'Invalid order items.';
  for (const item of items) {
    if (!item || typeof item !== 'object') return 'Invalid order items.';
    item.name = cleanText(item.name, 160);
    item.sku = cleanText(item.sku, 80);
    item.color = cleanText(item.color, 60);
    item.size = cleanText(item.size, 20);
    const qty = Number(item.quantity ?? 1);
    const price = Number(item.price ?? 0);
    if (!Number.isInteger(qty) || qty < 1 || qty > 10 || !Number.isFinite(price) || price < 0 || price > 100000) {
      return 'Invalid order item quantity or price.';
    }
    item.quantity = qty;
    item.price = price;
  }
  return '';
}

function requireAdmin(req, res, next) {
  const expected = process.env.ADMIN_TOKEN || '';
  if (!expected) {
    res.set('WWW-Authenticate', 'Basic realm="TRIVE Admin"');
    return res.status(503).json({ success: false, message: 'Admin access is not configured. Set ADMIN_TOKEN in the backend environment.' });
  }
  let supplied = req.get('x-admin-token') || '';
  const auth = req.get('authorization') || '';
  if (!supplied && auth.startsWith('Basic ')) {
    try {
      const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8');
      const idx = decoded.indexOf(':');
      if (idx >= 0 && decoded.slice(0, idx) === 'admin') supplied = decoded.slice(idx + 1);
    } catch {}
  }
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.set('WWW-Authenticate', 'Basic realm="TRIVE Admin"');
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}


app.use((req, res, next) => {
  let p = req.path || '';
  try { p = decodeURIComponent(p); } catch {}
  const blocked = /^\/(?:backend|classic-backup|new-web|triox-site|v2-launch|data|images|\.vscode)(?:\/|$)/.test(p)
    || /^\/(?:TRIVE_AUDIT_REPORT\.txt|app\.js|apps-script\.gs|backup_index_text\.txt|bot\.js|cart\.js|catalog-view\.html|checkout-views\.html|footer\.html|generate_payloads\.js|get_chat_id\.js|header\.html|index-classic-backup\.html|index-v2\.html|instagram-teaser\.html|order\.js|orders\.json|package(?:-lock)?\.json|products-generated\.json|reviews\.(?:js|json)|server\.js|styles\.css|test_sandbox\.js|test_tg\.js|trive_catalogue\.csv|update\.ps1)$/.test(p);
  if (blocked) return res.status(404).send('Not found');
  next();
});
app.use(express.static(__dirname));

const ORDERS_FILE = path.join(__dirname, 'orders.json');
if (!fs.existsSync(ORDERS_FILE)) {
  fs.writeFileSync(ORDERS_FILE, '[]', 'utf8');
}

function readOrdersSafe() {
  try {
    const raw = fs.readFileSync(ORDERS_FILE, 'utf8').replace(/^\uFEFF/, '').trim();
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

const FIRST50_LIMIT = 50;
let first50UsedCount = 0;

app.get('/api/promo-status/:code', (req, res) => {
  const code = String(req.params.code || '').trim().toUpperCase();
  if (code === 'FIRST50') {
    const remaining = Math.max(0, FIRST50_LIMIT - first50UsedCount);
    return res.json({ code: 'FIRST50', available: remaining > 0, remaining, limit: FIRST50_LIMIT });
  }
  return res.json({ code, available: true });
});
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    brand: 'TRIVÉ // HEAVYWEAR',
    timestamp: new Date().toISOString()
  });
});

app.post('/api/order', orderRateLimit, async (req, res) => {
  const appliedPromo = String(req.body?.promoCode || req.body?.couponCode || '').trim().toUpperCase();
  try {
    const {
      customer = {},
      product = {},
      items = [],
      color = 'Standard',
      size = 'L',
      quantity = 1,
      utr = 'COD_ORDER',
      paymentMode = 'UPI',
      address = {}
    } = req.body;

    const validationError = validateOrderBasics(customer, address) || validateItems(items);
    if (validationError || !address.street) {
      return res.status(400).json({
        success: false,
        message: validationError || 'Missing required customer or shipping fields.'
      });
    }
    if (!validPaymentRef(paymentMode, utr)) {
      return res.status(400).json({ success: false, message: 'Invalid payment reference.' });
    }
    const requestedQty = Number(quantity || items[0]?.quantity || 1);
    if (!Number.isInteger(requestedQty) || requestedQty < 1 || requestedQty > 10) {
      return res.status(400).json({ success: false, message: 'Invalid order quantity.' });
    }
    const computedItemsTotal = Array.isArray(items) && items.length
      ? items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0)
      : 0;
    const totalAmount = Number(req.body?.totalAmount) || computedItemsTotal || Number(product.price) || 0;
    if (!Number.isFinite(totalAmount) || totalAmount < 1 || totalAmount > 100000) {
      return res.status(400).json({ success: false, message: 'Invalid order total.' });
    }

    const suppliedOrderId = cleanOrderId(req.body?.orderId);
    const idempotencyKey = cleanOrderId(req.body?.idempotencyKey) || suppliedOrderId;
    const existingOrdersBeforeCreate = readOrdersSafe();
    const existingOrder = idempotencyKey
      ? existingOrdersBeforeCreate.find(o => o.orderId === idempotencyKey || o.idempotencyKey === idempotencyKey)
      : null;
    if (existingOrder) {
      return res.status(200).json({
        success: true,
        duplicate: true,
        orderId: existingOrder.orderId,
        sheetSynced: Boolean(existingOrder.sheetSynced),
        message: 'Order already recorded.'
      });
    }
    if (appliedPromo === 'FIRST50' && first50UsedCount >= FIRST50_LIMIT) {
      return res.status(400).json({ success: false, message: 'FIRST50 limit (50 orders) reached.' });
    }

    const orderId = suppliedOrderId || `TV-${Date.now().toString().slice(-6)}`;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const orderRecord = {
      orderId,
      idempotencyKey: idempotencyKey || orderId,
      timestamp,
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email || 'support.trive@gmail.com'
      },
      items:
        items.length > 0
          ? items
          : [{ name: product.name, sku: product.sku, color, size, quantity, price: product.price }],
      totalAmount,
      paymentMode,
      utr,
      address: {
        street: address.street,
        city: address.city,
        state: address.state || 'Madhya Pradesh',
        pincode: address.pincode || ''
      },
      fulfillmentStatus: 'QUEUED_FOR_QIKINK'
    };

    // 1. Save Order Locally
    const existingOrders = readOrdersSafe();
    existingOrders.unshift(orderRecord);
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(existingOrders, null, 2), 'utf8');
    if (appliedPromo === 'FIRST50') first50UsedCount += 1;

    // 2. Forward to Google Apps Script (Logs to Sheet + Sends Gmail via GmailApp + Pushes to Qikink)
    let sheetSynced = false;
    let sheetError = null;
    if (process.env.GOOGLE_SHEET_WEBHOOK) {
      try {
        const primaryItem = orderRecord.items[0] || {};
        const scriptPayload = {
          webhookSecret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET || '',
          orderId,
          paymentMode,
          utr,
          items: orderRecord.items,
          customer: orderRecord.customer,
          product: {
            name: orderRecord.items.map((i) => `${i.name} (${i.color}/${i.size} x${i.quantity})`).join(', ') || primaryItem.name,
            price: String(orderRecord.totalAmount)
          },
          payment: {
            paymentId: `${paymentMode} // ${utr}`
          },
          address: orderRecord.address
        };
        const gsRes = await fetch(process.env.GOOGLE_SHEET_WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'follow',
          body: JSON.stringify(scriptPayload)
        });
        await gsRes.text();
        sheetSynced = gsRes.ok;
        console.log(`[TRIVÉ Apps Script Sync]: #${orderId} -> status=${gsRes.status}`);
      } catch (gsErr) {
        sheetError = gsErr.message;
        console.error('[TRIVÉ Apps Script Webhook Error]:', gsErr.message);
      }
    } else {
      sheetError = 'GOOGLE_SHEET_WEBHOOK not set in Render Environment';
    }

    console.log(`[TRIVÉ ORDER LOGGED] #${orderId} | sheetSynced=${sheetSynced}`);

    orderRecord.sheetSynced = sheetSynced;
    const savedOrders = readOrdersSafe();
    const savedOrder = savedOrders.find(o => o.orderId === orderId);
    if (savedOrder) {
      savedOrder.sheetSynced = sheetSynced;
      fs.writeFileSync(ORDERS_FILE, JSON.stringify(savedOrders, null, 2), 'utf8');
    }
    return res.status(200).json({
      success: true,
      orderId,
      sheetSynced,
      message: 'Order recorded.'
    });
  } catch (error) {
    console.error('[TRIVÉ Order API Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error while saving order.'
    });
  }
});


const paidUpiRefs = new Set();

app.post('/api/payment-confirm', adminRateLimit, requireAdmin, (req, res) => {
  const ref = cleanText(req.body?.refId || req.body?.tr || req.body?.reference || '', 100);
  if (!ref) {
    return res.status(400).json({ success: false, message: 'Missing payment reference ID.' });
  }
  paidUpiRefs.add(ref);
  return res.json({ success: true, refId: ref, status: 'PAID', paid: true });
});

app.get('/api/payment-status/:refId', (req, res) => {
  const ref = cleanText(req.params.refId || '', 100);
  const isPaid = paidUpiRefs.has(ref);
  return res.json({
    refId: ref,
    paid: isPaid,
    status: isPaid ? 'PAID' : 'PENDING'
  });
});

app.get('/api/orders', adminRateLimit, requireAdmin, (req, res) => {
  const orders = readOrdersSafe();
  res.json({ count: orders.length, orders });
});

app.listen(PORT, () => {
  console.log(`⚡ TRIVÉ Backend Server running on port ${PORT}`);
});

process.on('uncaughtException', (err) => {
  console.error('[TRIVÉ Uncaught Guard]:', err.message || err);
});
process.on('unhandledRejection', (err) => {
  console.error('[TRIVÉ Rejection Guard]:', err && err.message ? err.message : err);
});


