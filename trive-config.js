/* TRIVÉ storefront configuration + tracking + PayU scaffold.
   ---------------------------------------------------------------
   Dev made a PayU account (25 Dec 2026) instead of Razorpay.
   To activate, fill ONLY:
     - payuMerchantKey : PayU "Merchant Key" (public identifier, safe here)
     - payuMode        : "test" first, then "live" after a successful test
     - metaPixelId     : Meta Pixel ID (numbers only, from Events Manager)
   The PayU SALT is SECRET. It must NEVER be put in this file, any
   frontend file, the repo, or chat. It lives only in the Cloudflare
   Worker backend as a secret, which creates the SHA-512 hash and
   verifies PayU's response hash (see audit report for the contract
   and ready-to-paste Worker code).
   While payuMerchantKey is empty, the store behaves exactly as before:
   no PayU button, no PayU calls, no Meta Pixel script. The existing
   UPI QR + 12-digit UTR and COD flows are untouched. */
window.TRIVE_CONFIG = {
  paymentProvider: "payu",
  payuMerchantKey: "4JMTiF",
  payuMode: "test",
  metaPixelId: "",
  gaMeasurementId: "G-272VM2K95T",
  apiBase: "https://trive-api.abhayvermasoni604.workers.dev"
};

(function () {
  var cfg = window.TRIVE_CONFIG;

  /* ---- Google Analytics (GA4) ----
     index.html already loads gtag inline; checkout/payment do not.
     Load it here only if it is not already present (no double count). */
  if (cfg.gaMeasurementId && typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.gaMeasurementId);
    document.head.appendChild(ga);
    window.gtag("js", new Date());
    window.gtag("config", cfg.gaMeasurementId);
  }

  /* ---- Meta Pixel ----
     Loaded ONLY when metaPixelId is filled. Empty ID = no fbq, no calls. */
  if (cfg.metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", cfg.metaPixelId);
    window.fbq("track", "PageView");
  }

  /* ---- Unified commerce tracking ----
     window.triveTrack("ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase",
       { value: 1599, currency: "INR", ids: ["karan-arjun-01"], name: "...", orderId: "TV-..." })
     Sends the Meta standard event (if Pixel is on) and the matching GA4
     ecommerce event (if gtag is present). Safe no-op otherwise. */
  var GA_EVENTS = { ViewContent: "view_item", AddToCart: "add_to_cart", InitiateCheckout: "begin_checkout", Purchase: "purchase" };
  window.triveTrack = function (event, data) {
    data = data || {};
    var value = Number(data.value) || 0;
    var ids = (data.ids || []).map(String);
    try {
      if (cfg.metaPixelId && typeof window.fbq === "function") {
        window.fbq("track", event, {
          value: value, currency: data.currency || "INR",
          content_ids: ids, content_type: "product",
          content_name: data.name || undefined,
          num_items: data.numItems || ids.length || undefined
        });
      }
    } catch (e) { /* tracking must never break shopping */ }
    try {
      if (typeof window.gtag === "function" && GA_EVENTS[event]) {
        window.gtag("event", GA_EVENTS[event], {
          currency: data.currency || "INR", value: value,
          transaction_id: data.orderId || undefined,
          items: (Array.isArray(data.items) && data.items.length ? data.items : ids.map(function (id) { return { id: id }; }))
            .map(function (it) { return { item_id: String(it.id), item_name: it.name || data.name || String(it.id), price: Number(it.price) || value, quantity: Number(it.quantity) || 1 }; })
        });
      }
    } catch (e) { /* ignore */ }
  };

  /* ---- PayU scaffold (hosted checkout) ----
     window.trivePayuReady() -> true only when a Merchant Key is configured.
     window.trivePayWithPayU({ amountRupees, name, email, phone, productinfo, txnid })
       1. Asks the Worker backend for the SHA-512 hash
          (POST {apiBase}/api/payu/hash {txnid, amount, productinfo, firstname, email, phone})
          -> expects { hash: "...", key, txnid, amount, productinfo, firstname, email, phone, surl, furl }.
          The Salt stays in the Worker; the browser never sees it.
       2. Builds a hidden form and submits it to PayU hosted checkout
          (test: https://test.payu.in/_payment, live: https://secure.payu.in/_payment).
       3. PayU POSTs the result to the Worker return endpoint
          ({apiBase}/api/payu/return), which verifies the reverse hash
          server-side and redirects back to payment.html?payu=success|failure
          with the PayU response fields. payment.html then re-checks via
          POST {apiBase}/api/payu/verify before placing the order.
     Rejects with a readable Error if not configured / backend missing, so
     the page falls back to the existing UPI QR + UTR flow. */
  window.trivePayuReady = function () {
    return cfg.paymentProvider === "payu" && !!(cfg.payuMerchantKey && cfg.payuMerchantKey.trim());
  };
  window.trivePayuAction = function () {
    return cfg.payuMode === "live" ? "https://secure.payu.in/_payment" : "https://test.payu.in/_payment";
  };

  window.trivePayWithPayU = function (opts) {
    opts = opts || {};
    if (!window.trivePayuReady()) return Promise.reject(new Error("PayU is not configured yet."));
    var amount = Number(opts.amountRupees);
    if (!amount || amount < 1) return Promise.reject(new Error("Invalid payment amount."));
    var payload = {
      key: cfg.payuMerchantKey.trim(),
      txnid: opts.txnid || ("TV" + Date.now().toString(36).toUpperCase()),
      amount: amount.toFixed(2),
      productinfo: (opts.productinfo || "TRIVE order").slice(0, 100),
      firstname: (opts.name || "Customer").split(" ")[0],
      email: opts.email || "",
      phone: String(opts.phone || "").replace(/\D/g, "").slice(-10)
    };
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timeout = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;
    return fetch(cfg.apiBase + "/api/payu/hash", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || !data.hash) throw new Error(data.error || "Secure payment could not start. Please use the UPI QR option below.");
        return data;
      });
    }).then(function (data) {
      if (timeout) clearTimeout(timeout);
      var fields = {
        key: data.key || payload.key,
        txnid: data.txnid || payload.txnid,
        amount: data.amount || payload.amount,
        productinfo: data.productinfo || payload.productinfo,
        firstname: data.firstname || payload.firstname,
        email: data.email || payload.email,
        phone: data.phone || payload.phone,
        surl: data.surl || (cfg.apiBase + "/api/payu/return"),
        furl: data.furl || (cfg.apiBase + "/api/payu/return"),
        hash: data.hash
      };
      var form = document.createElement("form");
      form.method = "POST";
      form.action = window.trivePayuAction();
      form.style.display = "none";
      Object.keys(fields).forEach(function (name) {
        var input = document.createElement("input");
        input.type = "hidden"; input.name = name; input.value = fields[name];
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit(); // browser leaves for PayU hosted checkout
      return fields; // (page unloads; kept for testability)
    }).catch(function (err) {
      if (timeout) clearTimeout(timeout);
      throw err;
    });
  };
})();
