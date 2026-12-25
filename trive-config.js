/* TRIVÉ storefront configuration + tracking + Razorpay scaffold.
   ---------------------------------------------------------------
   TOMORROW (26 Dec 2026) Dev provides ONLY:
     - razorpayKeyId : Razorpay "Key ID" (starts with rzp_test_ or rzp_live_)
     - metaPixelId   : Meta Pixel ID (numbers only, from Events Manager)
   Paste them between the quotes below and push. Nothing else changes.
   The Razorpay SECRET key must NEVER be put in this file, any frontend
   file, or chat. It lives only in the Cloudflare Worker backend, which
   creates orders and verifies payment signatures (see audit report).
   While both values are empty, the store behaves exactly as before:
   no Razorpay script, no Meta Pixel script, zero extra network calls. */
window.TRIVE_CONFIG = {
  razorpayKeyId: "",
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
          items: ids.map(function (id) { return { item_id: id, item_name: data.name || id, price: value, quantity: 1 }; })
        });
      }
    } catch (e) { /* ignore */ }
  };

  /* ---- Razorpay scaffold ----
     window.triveRazorpayReady() -> true only when a Key ID is configured.
     window.trivePayWithRazorpay({ amountRupees, name, email, phone, receipt })
       1. Asks the Worker backend to create a Razorpay order
          (POST {apiBase}/api/razorpay/order {amount: paise, currency, receipt})
          -> expects { orderId: "order_..." }.
       2. Loads Razorpay Checkout.js (only now, only if key present) and opens it.
       3. Resolves with { razorpay_order_id, razorpay_payment_id, razorpay_signature }
          for the backend to verify (POST {apiBase}/api/razorpay/verify).
     Rejects with a readable Error on cancel/failure/backend-missing so the
     page can fall back to the existing UPI QR + UTR flow. */
  window.triveRazorpayReady = function () { return !!(cfg.razorpayKeyId && cfg.razorpayKeyId.trim()); };

  function loadRazorpayScript() {
    return new Promise(function (resolve, reject) {
      if (window.Razorpay) return resolve();
      var s = document.createElement("script");
      s.src = "https://checkout.razorpay.com/v1/checkout.js";
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Razorpay checkout could not load. Please use the UPI QR option below.")); };
      document.head.appendChild(s);
    });
  }

  window.trivePayWithRazorpay = function (opts) {
    opts = opts || {};
    if (!window.triveRazorpayReady()) return Promise.reject(new Error("Razorpay is not configured yet."));
    var amountPaise = Math.round(Number(opts.amountRupees) * 100);
    if (!amountPaise || amountPaise < 100) return Promise.reject(new Error("Invalid payment amount."));
    return fetch(cfg.apiBase + "/api/razorpay/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: amountPaise, currency: "INR", receipt: opts.receipt || ("TV-" + Date.now()) })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || !data.orderId) throw new Error(data.error || "Payment order could not be created. Please use the UPI QR option below.");
        return data.orderId;
      });
    }).then(function (orderId) {
      return loadRazorpayScript().then(function () { return orderId; });
    }).then(function (orderId) {
      return new Promise(function (resolve, reject) {
        var rzp = new window.Razorpay({
          key: cfg.razorpayKeyId.trim(),
          amount: amountPaise,
          currency: "INR",
          name: "TRIVÉ",
          description: opts.description || "TRIVÉ order",
          order_id: orderId,
          prefill: { name: opts.name || "", email: opts.email || "", contact: opts.phone || "" },
          theme: { color: "#8C6A12" },
          handler: function (resp) { resolve(resp); },
          modal: { ondismiss: function () { reject(new Error("Payment window closed. You can pay with the UPI QR option below.")); } }
        });
        rzp.on("payment.failed", function (resp) {
          reject(new Error((resp && resp.error && resp.error.description) || "Payment failed. Please try the UPI QR option below."));
        });
        rzp.open();
      });
    });
  };
})();
