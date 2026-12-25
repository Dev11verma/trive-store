function doPost(e) {
  var ss = SpreadsheetApp.openById("1MLLheo6Sz_2xPSSikNEKsR8KMCHMT0SB8LeHMZyYHg0");
  var sheet = ss.getActiveSheet();

  var orderId = "TV-" + Date.now().toString().slice(-6);
  var name = "Valued Customer";
  var phone = "N/A";
  var prodName = "TRIVÉ Garment";
  var price = "1499";
  var paymentId = "COD_ORDER";
  var paymentMode = "prepaid";
  var rawItems = [];
  var rawData = {};

  var street = "";
  var city = "";
  var state = "";
  var pincode = "";

  try {
    if (e && e.postData && e.postData.contents) {
      rawData = JSON.parse(e.postData.contents);
      if (rawData.orderId) orderId = String(rawData.orderId).replace(/^#/, "");
      if (rawData.customer) {
        name = rawData.customer.name || name;
        phone = rawData.customer.phone || phone;
      }
      if (rawData.product) {
        prodName = rawData.product.name || prodName;
        price = rawData.product.price || price;
      }
      if (Array.isArray(rawData.items) && rawData.items.length > 0) {
        rawItems = rawData.items;
      }
      if (rawData.payment) {
        paymentId = rawData.payment.paymentId || rawData.payment.razorpay_payment_id || paymentId;
      } else if (rawData.razorpay_payment_id) {
        paymentId = rawData.razorpay_payment_id;
      } else if (rawData.utr) {
        paymentId = rawData.utr;
      }
      if (String(paymentId).toUpperCase().indexOf("COD") !== -1 || String(rawData.paymentMode || "").toUpperCase() === "COD") {
        paymentMode = "cod";
      }
      if (rawData.address) {
        street = rawData.address.street || "";
        city = rawData.address.city || "";
        state = rawData.address.state || "";
        pincode = rawData.address.pincode || rawData.address.zip || "";
      }
    }
  } catch (err) {
    Logger.log("Payload Parse Warning: " + err.toString());
  }

  // Optional shared-secret authentication. Set WEBHOOK_SECRET in Script
  // Properties and GOOGLE_SHEET_WEBHOOK_SECRET in the calling backend only
  // after this updated Apps Script version is deployed.
  var expectedWebhookSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET") || "";
  if (expectedWebhookSecret && String(rawData.webhookSecret || "") !== expectedWebhookSecret) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: "Unauthorized" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  orderId = String(orderId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || ("TV-" + Date.now().toString().slice(-6));
  name = String(name || "Valued Customer").slice(0, 100);
  phone = String(phone || "N/A").slice(0, 20);
  prodName = String(prodName || "TRIVÉ Garment").slice(0, 500);
  var numericPrice = Number(price);
  price = isFinite(numericPrice) && numericPrice >= 1 && numericPrice <= 100000 ? String(numericPrice) : "1499";
  paymentId = String(paymentId || "COD_ORDER").slice(0, 100);
  street = String(street || "").slice(0, 240);
  city = String(city || "").slice(0, 80);
  state = String(state || "").slice(0, 80);
  pincode = String(pincode || "").slice(0, 12);
  if (rawItems.length > 20) rawItems = rawItems.slice(0, 20);

  var fullAddress = street + (city ? ", " + city : "") + (state ? ", " + state : "") + (pincode ? " - " + pincode : "");
  if (fullAddress.trim() === "") fullAddress = "Address not provided";

  var istTimestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy, hh:mm:ss a");

  sheet.appendRow([orderId, name, phone, prodName, price, fullAddress, paymentId, istTimestamp]);

  var emailSent = false;
  try {
    var modeLabel = paymentMode === "cod" ? "COD" : "PAID / UPI";
    var emailSubject = "⚡ [NEW ORDER #" + orderId + "] ₹" + price + " • " + name + " (" + modeLabel + ")";
    var emailBody =
      "NEW TRIVÉ ARCHIVAL ORDER RECEIVED\n" +
      "====================================\n" +
      "Order ID: #" + orderId + "\n" +
      "Placed On: " + istTimestamp + " IST\n" +
      "Payment Ref / Mode: " + paymentId + "\n" +
      "Amount: ₹" + price + "\n\n" +
      "CUSTOMER & SHIPPING\n" +
      "------------------------------------\n" +
      "Name: " + name + "\n" +
      "Phone / WhatsApp: " + phone + "\n" +
      "Delivery Address: " + fullAddress + "\n\n" +
      "GARMENTS TO PRINT & DISPATCH\n" +
      "------------------------------------\n" +
      prodName + "\n\n" +
      "Sheet Updated: https://docs.google.com/spreadsheets/d/1MLLheo6Sz_2xPSSikNEKsR8KMCHMT0SB8LeHMZyYHg0\n";

    GmailApp.sendEmail("abhayvermasoni604@gmail.com,support.trive@gmail.com", emailSubject, emailBody);
    emailSent = true;
  } catch (mailErr) {
    Logger.log("GmailApp Error: " + mailErr.toString());
  }

  var qikinkStatus = "SKIPPED";
  try {
    qikinkStatus = sendOrderToQikink(orderId, name, phone, street, city, state, pincode, prodName, price, paymentMode, rawItems);
  } catch (qikErr) {
    qikinkStatus = "ERROR: " + qikErr.toString();
  }

  return ContentService.createTextOutput(
    JSON.stringify({ status: "success", orderId: orderId, emailSent: emailSent, qikinkStatus: qikinkStatus })
  ).setMimeType(ContentService.MimeType.JSON);
}

function mapProductToQikinkSku(itemName) {
  var lowerName = String(itemName || "").toLowerCase();
  if (lowerName.indexOf("spiritual") !== -1) return "65061774";
  if (lowerName.indexOf("parth") !== -1) return "65061750";
  if (lowerName.indexOf("karan arjun") !== -1) return "65061682";
  if (lowerName.indexOf("calm-a-sutra") !== -1) return "65061562";
  if (lowerName.indexOf("born to rule") !== -1) return "65056214";
  if (lowerName.indexOf("acid wash") !== -1 || lowerName.indexOf("please everyone") !== -1) return "65053748";
  if (lowerName.indexOf("trilayer") !== -1) return "65051598";
  return "65061644";
}

function sendOrderToQikink(orderId, name, phone, street, city, state, pincode, prodName, price, paymentMode, rawItems) {
  var props = PropertiesService.getScriptProperties();
  var clientId = props.getProperty("QIKINK_CLIENT_ID") || "YOUR_QIKINK_CLIENT_ID";
  var clientSecret = props.getProperty("QIKINK_CLIENT_SECRET") || "YOUR_QIKINK_CLIENT_SECRET";

  var authResponse = UrlFetchApp.fetch("https://api.qikink.com/api/v1/oauth/token", {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ client_id: clientId, client_secret: clientSecret }),
    muteHttpExceptions: true
  });
  var authResult = JSON.parse(authResponse.getContentText());
  var accessToken = authResult.access_token || authResult.token;
  if (!accessToken) throw new Error("Failed to authenticate with Qikink: " + authResponse.getContentText());

  var lineItems = [];
  if (Array.isArray(rawItems) && rawItems.length > 0) {
    for (var i = 0; i < rawItems.length; i++) {
      var it = rawItems[i];
      lineItems.push({
        sku: mapProductToQikinkSku(it.name || prodName),
        quantity: Number(it.quantity) || 1,
        price: Number(it.price) || Number(price) || 1499
      });
    }
  } else {
    lineItems.push({ sku: mapProductToQikinkSku(prodName), quantity: 1, price: Number(price) || 1499 });
  }

  var orderRes = UrlFetchApp.fetch("https://api.qikink.com/api/v1/orders", {
    method: "post",
    contentType: "application/json",
    headers: { Authorization: "Bearer " + accessToken },
    payload: JSON.stringify({
      order_id: orderId,
      payment_mode: paymentMode || "prepaid",
      total_amount: Number(price) || 1499,
      shipping_address: {
        name: name,
        phone: String(phone).replace(/^0+/, ""),
        address: street || "Main Street",
        city: city || "Bhopal",
        state: state || "Madhya Pradesh",
        pincode: String(pincode || "462044")
      },
      items: lineItems
    }),
    muteHttpExceptions: true
  });
  return orderRes.getResponseCode() >= 200 && orderRes.getResponseCode() < 300
    ? "HTTP_" + orderRes.getResponseCode() + ": accepted"
    : "HTTP_" + orderRes.getResponseCode() + ": review required";
}

function doGet(e) {
  return ContentService.createTextOutput("TRIVÉ Automated Backend & Qikink Connector is active.");
}
