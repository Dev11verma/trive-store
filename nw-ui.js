let showFront = false, payMode = "UPI";
let searchQuery = "", activeFilter = "all";
const colorIdx = {}, sizeIdx = {};
let nwBag = JSON.parse(localStorage.getItem("trive_cart") || localStorage.getItem("nw_trive_bag") || "[]");

function mountShell() {
  document.getElementById("root-ticker").innerHTML = `<div class="nw-ticker">DROP 01 LIVE // BORN TO RULE • FIRST50 = ₹300 OFF ON ₹2,500+ • UPI ₹0 FEE • COD +₹149</div>`;
  document.getElementById("root-header").innerHTML = `<div class="nw-header"><nav class="nw-nav"><a href="index.html" class="nw-brand">TRIVÉ</a><div class="nw-links"><a href="#root-wardrobe">Wardrobe</a><a href="#root-hoodies">Hoodies</a><a href="#root-zip-hoodies">Zip Hoodies</a><a href="#root-jackets">Jackets</a><a href="#root-tees">Tees &amp; Sweatshirts</a><a href="#root-shirts">Shirts</a><a href="#root-lowerwear">Lowerwear</a><a href="#root-custom">Custom Atelier</a><a href="#root-reviews">Reviews</a><a href="#root-faq">FAQ</a><a href="#root-story">Our Story</a></div><div class="nw-actions"><button type="button" class="nw-btn ghost nw-burger" aria-label="Menu" onclick="document.querySelector('.nw-links').classList.toggle('open')">☰</button><button type="button" class="nw-btn ghost" onclick="openTrackModal()">Track AWB</button><button type="button" class="nw-btn" onclick="openBag()">Bag (<span id="nw-bag-count">0</span>)</button></div></nav></div>`;
  document.getElementById("root-banner").innerHTML = `<div class="nw-banner"><div class="nw-banner-box"><img src="assets/Main/banner.svg" fetchpriority="high" alt="TRIVÉ Archival Heritage Banner" onerror="this.style.display='none'" /><div class="nw-banner-bar"><span style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-soft);font-weight:700;">DROP 01 // ARCHIVAL HEAVYWEAR</span><button type="button" class="nw-btn" style="background:var(--gold-soft);color:#161412;border-color:var(--gold-soft);" onclick="toggleGlobalView()">View: <span id="nw-view-txt">Back Artwork</span></button></div></div><div class="nw-trust"><span>✓ COD Available</span><span>✓ 7-Day Size Exchange</span><span>✓ Pan-India Delivery 5–7 Days</span><span>✓ UPI Prepaid ₹0 Fee</span></div></div>`;
  document.getElementById("root-lookbook").innerHTML = `<div class="nw-lookbook"><div class="nw-marquee" id="nw-lookbook-track"></div></div>`;
  document.getElementById("root-slogan").innerHTML = `<div class="nw-creed"><span class="nw-seal">त्रि वे • ARCHIVE 01</span><h1>BORN TO RULE</h1><p>Heavyweight silhouettes rooted in Indian heritage, sovereign self-expression, and fearless street culture. Designed back-artwork first so your presence speaks before you turn around.</p><div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;"><a href="#root-hoodies" class="nw-btn">Shop Heavy Hoodies</a><a href="#root-tees" class="nw-btn ghost">Shop Tees &amp; Sweatshirts</a></div></div><div class="nw-searchbar"><input type="search" id="nw-search" placeholder="Product dhoondho… jaise Karan Arjun, Wabi Sabi" oninput="setSearch(this.value)" aria-label="Search products" /><div class="nw-chips"><button type="button" class="nw-chip active" data-filter="all" onclick="setFilter('all',this)">All</button><button type="button" class="nw-chip" data-filter="hoodie" onclick="setFilter('hoodie',this)">Hoodies</button><button type="button" class="nw-chip" data-filter="zip" onclick="setFilter('zip',this)">Zip</button><button type="button" class="nw-chip" data-filter="jacket" onclick="setFilter('jacket',this)">Jackets</button><button type="button" class="nw-chip" data-filter="tee" onclick="setFilter('tee',this)">Tees</button><button type="button" class="nw-chip" data-filter="shirt" onclick="setFilter('shirt',this)">Shirts</button><button type="button" class="nw-chip" data-filter="lower" onclick="setFilter('lower',this)">Lowerwear</button></div><p id="nw-no-results" style="display:none;text-align:center;color:var(--ink-muted);font-size:14px;margin-top:12px;">Kuch nahi mila bhai — doosra naam try karo, ya WhatsApp par pooch lo.</p></div>`;
  document.getElementById("root-hoodies").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">380–420 GSM FRENCH TERRY</span><h2>HEAVYWEIGHT HOODIES</h2></div><span style="font-size:13px;color:var(--ink-muted);">Tap or hover a card for front view</span></div><div class="nw-grid" id="nw-hoodie-grid"></div></div>`;

  if (document.getElementById("root-zip-hoodies")) {
    document.getElementById("root-zip-hoodies").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">FULL-ZIP ARCHIVAL FLEECE</span><h2>ZIPPED-UP HOODIES</h2></div><span style="font-size:13px;color:var(--ink-muted);">Tap or hover a card for front view</span></div><div class="nw-grid" id="nw-zip-grid"></div></div>`;
  }

  if (document.getElementById("root-jackets")) {
    document.getElementById("root-jackets").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;">STRUCTURED OUTERWEAR</span><h2>JACKETS</h2></div><span style="font-size:13px;color:var(--ink-muted);">Heavyweight Varsity &amp; Street Outerwear</span></div><div class="nw-grid" id="nw-jacket-grid"></div></div>`;
  }

  document.getElementById("root-tees").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">240–260 GSM TEES &amp; ARCHIVAL SWEATSHIRTS</span><h2>T-SHIRTS &amp; SWEATSHIRTS</h2></div><span style="font-size:13px;color:var(--ink-muted);">Drop 01 &amp; Crewneck Collection</span></div><div class="nw-grid" id="nw-tee-grid"></div></div>`;

  if (document.getElementById("root-shirts")) {
    document.getElementById("root-shirts").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">ARCHIVAL SHIRTS &amp; OVERSHIRTS</span><h2>SHIRTS</h2></div><span style="font-size:13px;color:var(--ink-muted);">Tap a card for full details</span></div><div class="nw-grid" id="nw-shirt-grid"></div></div>`;
  }

  document.getElementById("root-lowerwear").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;">HEAVY TERRY &amp; JOGGERS</span><h2>LOWERWEAR</h2></div><span style="font-size:13px;color:var(--ink-muted);">Wide-Leg Sweatpants &amp; Cuffed Joggers</span></div><div class="nw-grid" id="nw-lower-grid" style="margin-bottom:24px;"></div><div class="nw-split"><div><h3 style="font-family:'Cinzel',serif;margin-bottom:8px;">Sovereign Heavy Cargo &amp; Archival Sweatpants</h3><p style="color:var(--ink-muted);font-size:14px;">Wide-leg heavyweight French terry sweatpants and utility cargos.</p><div style="display:flex;gap:8px;margin-top:16px;"><input type="email" id="nw-notify-email" placeholder="Enter email for early access..." style="flex:1;padding:10px 14px;border-radius:10px;border:1px solid var(--border);" /><button type="button" class="nw-btn" onclick="notifyLowerwear()">Notify Me</button></div><p id="nw-notify-msg" style="font-size:12px;color:var(--gold);font-weight:700;margin-top:8px;"></p></div><div style="background:var(--bg-dark);color:var(--ink-light);border-radius:14px;padding:22px;display:flex;flex-direction:column;justify-content:center;"><span style="color:var(--gold-soft);font-size:11px;font-weight:700;letter-spacing:.14em;">EARLY ACCESS PERK</span><strong style="font-family:'Cinzel',serif;font-size:20px;margin:8px 0;">First 100 Waitlist Members Get Priority Sizing</strong></div></div></div>`;

  document.getElementById("root-custom").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">1-OF-1 BESPOKE • UPI PREPAID ONLY</span><h2>TRIVÉ CUSTOM ATELIER</h2></div></div><div class="nw-split"><div style="display:flex;flex-direction:column;gap:12px;"><select id="cust-garment" onchange="updateCustomPreview()" style="padding:10px;border-radius:10px;border:1px solid var(--border);"><option value="Heavyweight Custom Hoodie|1599">Heavyweight Custom Hoodie — ₹1,599</option><option value="Oversized Custom Graphic Tee|1299">Oversized Custom Tee — ₹1,299</option></select><input type="text" id="cust-text" maxlength="26" value="BORN TO RULE // 01" oninput="updateCustomPreview()" style="padding:10px;border-radius:10px;border:1px solid var(--border);" /><div style="display:flex;gap:10px;"><select id="cust-ink" onchange="updateCustomPreview()" style="flex:1;padding:10px;border-radius:10px;border:1px solid var(--border);"><option value="#D4AF37">Antique Gold</option><option value="#9E2A2B">Vermilion Red</option><option value="#F6F2EA">Bone Ivory</option></select><select id="cust-size" style="width:110px;padding:10px;border-radius:10px;border:1px solid var(--border);"><option>S</option><option>M</option><option selected>L</option><option>XL</option></select></div><button type="button" class="nw-add" onclick="addCustomToBag()">+ Add Custom Piece (UPI Prepaid)</button></div><div style="background:var(--bg-dark);border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#F6F2EA;"><div id="cust-preview-txt" style="font-family:'Cinzel',serif;font-size:20px;font-weight:800;color:#D4AF37;">BORN TO RULE // 01</div><div id="cust-price-lbl" style="margin-top:12px;font-weight:700;">₹1,599 (UPI Prepaid Only)</div></div></div></div>`;
  document.getElementById("root-reviews").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">COMMUNITY</span><h2>CUSTOMER PYAAR ❤️</h2></div><span style="font-size:13px;color:var(--ink-muted);">Customer photos aur papers upar lookbook mein bhi lage hain — scroll karke dekho.</span></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">${NW_DATA.reviews.map(r=>`<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:14px;padding:18px;"><strong>${r.name}</strong><p style="font-size:13px;color:var(--ink-muted);margin-top:6px;">"${r.quote}"</p></div>`).join("")}</div></div>`;
  document.getElementById("root-faq").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><h2>FREQUENT QUESTIONS</h2></div><div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:10px 22px;">${NW_DATA.faqs.map((f,i)=>`<div class="nw-faq-item ${i===0?"open":""}"><button type="button" class="nw-faq-q" onclick="this.parentElement.classList.toggle('open')"><span>${f.q}</span><span>+</span></button><div class="nw-faq-a">${f.a}</div></div>`).join("")}</div></div>`;
  document.getElementById("root-story").innerHTML = `<div class="nw-sec"><div class="nw-split"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">OUR STORY</span><h2 style="font-family:'Cinzel',serif;margin:6px 0 12px;">BORN TO RULE</h2><p style="color:var(--ink-muted);font-size:14px;">TRIVÉ blends Indian heritage, back-first artwork, and heavyweight street silhouettes.</p></div><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;">OUR VISION</span><h2 style="font-family:'Cinzel',serif;margin:6px 0 12px;">CRAFT OVER NOISE</h2><p style="color:var(--ink-muted);font-size:14px;">Focused runs, transparent pricing, and direct dispatch tracking.</p></div></div></div>`;
  document.getElementById("root-footer").innerHTML = `<div class="nw-footer"><div class="nw-footer-grid"><div><div style="font-family:'Cinzel',serif;font-size:22px;font-weight:800;letter-spacing:.18em;color:#F6F2EA;margin-bottom:8px;">TRIVÉ</div><p style="font-size:13px;">Born to Rule • Archival Streetwear.</p></div><div><h4>About</h4><button type="button" onclick="openPolicy('vision')">Our Vision</button><button type="button" onclick="openPolicy('disclaimer')">Disclaimer</button><button type="button" onclick="openPolicy('contact')">Contact</button></div><div><h4>Policies</h4><button type="button" onclick="openPolicy('shipping')">Shipping Policy</button><button type="button" onclick="openPolicy('returns')">Return and Refund Policy</button><button type="button" onclick="openPolicy('terms')">Terms of Service</button><button type="button" onclick="openPolicy('privacy')">Privacy Policy</button></div><div><h4>Links</h4><a href="mailto:support.trive@gmail.com">support.trive@gmail.com</a></div></div></div>`;
  document.getElementById("root-modals").innerHTML = `<div class="nw-modal-bg" id="nw-bag-modal" onclick="if(event.target===this) closeBag()"><div class="nw-modal-card"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong style="font-family:'Cinzel',serif;font-size:18px;">YOUR BAG</strong><button type="button" onclick="closeBag()" style="background:none;border:none;font-size:20px;cursor:pointer;">✕</button></div><div id="nw-bag-list" style="display:flex;flex-direction:column;gap:10px;max-height:260px;overflow-y:auto;"></div><div style="display:flex;gap:8px;margin-top:14px;"><button type="button" id="nw-pay-upi" class="nw-btn" style="flex:1;" onclick="setPay('UPI')">UPI Prepaid (₹0)</button><button type="button" id="nw-pay-cod" class="nw-btn ghost" style="flex:1;" onclick="setPay('COD')">COD (+₹149)</button></div><div style="border-top:1px solid var(--border);padding-top:14px;margin-top:14px;display:flex;justify-content:space-between;align-items:center;"><strong id="nw-bag-total" style="font-size:17px;">Total: ₹0</strong><button type="button" id="nw-checkout-btn" class="nw-btn" onclick="openRealCheckout()">Proceed to Checkout →</button></div></div></div><div class="nw-modal-bg" id="nw-policy-modal" onclick="if(event.target===this) this.classList.remove('open')"><div class="nw-modal-card"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong id="nw-pol-title" style="font-family:'Cinzel',serif;font-size:18px;">POLICY</strong><button type="button" onclick="document.getElementById('nw-policy-modal').classList.remove('open')" style="background:none;border:none;font-size:20px;cursor:pointer;">✕</button></div><div id="nw-pol-body" style="font-size:14px;color:var(--ink-muted);"></div></div></div><div class="nw-modal-bg" id="nw-track-modal" onclick="if(event.target===this) this.classList.remove('open')"><div class="nw-modal-card" style="max-width:440px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><strong style="font-family:'Cinzel',serif;font-size:17px;">TRACK AWB</strong><button type="button" onclick="document.getElementById('nw-track-modal').classList.remove('open')" style="background:none;border:none;font-size:20px;cursor:pointer;">✕</button></div><div style="display:flex;gap:8px;"><input type="text" id="nw-awb-input" placeholder="Enter AWB..." style="flex:1;padding:10px;border-radius:10px;border:1px solid var(--border);" /><button type="button" class="nw-btn" onclick="const v=document.getElementById('nw-awb-input').value.trim(); if(v) window.open('https://courierupdates.com/?awb='+encodeURIComponent(v),'_blank','noopener');">Track</button></div></div></div><div class="nw-modal-bg" id="nw-product-modal" onclick="if(event.target===this) closeProduct()"><div class="nw-modal-card" style="max-width:760px;"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong style="font-family:'Cinzel',serif;font-size:18px;">PRODUCT DETAILS</strong><button type="button" onclick="closeProduct()" style="background:none;border:none;font-size:20px;cursor:pointer;">✕</button></div><div id="nw-product-body"></div></div></div><div class="nw-sticky-bar"><a href="#root-hoodies" class="nw-sticky-shop">🛍 Shop Now</a><a href="https://wa.me/919202142350?text=Hi%20TRIV%C3%89!%20Mujhe%20order%20karna%20hai." target="_blank" rel="noopener noreferrer" class="nw-sticky-wa">💬 WhatsApp Order</a></div>`;
}

function toggleGlobalView(){
  showFront=!showFront;
  document.getElementById("nw-view-txt").textContent=showFront?"Front View":"Back Artwork";
  renderCatalogs();
}

function renderLookbook() {
  const track = document.getElementById("nw-lookbook-track");
  if (!track) return;
  const lookbookItems = [
    { id: "lb-18", img: "assets/lookbook/160970.png", caption: "You Might Be Drunk // Lookbook 01" },
    { id: "lb-19", img: "assets/lookbook/160971.png", caption: "You Might Be Drunk // Monochrome Edit" },
    { id: "lb-20", img: "assets/lookbook/160972.jpeg", caption: "You Might Be Drunk // Rooftop Fit" },
    { id: "lb-14", img: "assets/lookbook/160966.jpeg", caption: "Karan Arjun // Monochrome Edit" },
    { id: "lb-15", img: "assets/lookbook/160967.jpeg", caption: "Main Character // Balcony Drop" },
    { id: "lb-16", img: "assets/lookbook/160968.jpeg", caption: "Main Character // Noir Fit" },
    { id: "lb-17", img: "assets/lookbook/160969.jpeg", caption: "Karan Arjun // Verified Fit" },
    { id: "lb-02", img: "assets/lookbook/160952.jpeg", caption: "Drop 01 // Street Edit" },
    { id: "lb-04", img: "assets/lookbook/160954.jpeg", caption: "Drop 01 // Studio & Street" },
    { id: "lb-06", img: "assets/lookbook/160957.jpeg", caption: "Drop 01 // Back Print Detail" },
    { id: "lb-07", img: "assets/lookbook/160958.jpeg", caption: "Drop 01 // Touring Fleece" },
    { id: "lb-08", img: "assets/lookbook/160959.jpeg", caption: "Drop 01 // On The Road" },
    { id: "lb-10", img: "assets/lookbook/160961.jpeg", caption: "Drop 01 // Everyday Drape" },
    { id: "lb-11", img: "assets/lookbook/160962.jpeg", caption: "Drop 01 // Unisex Fit" },
    { id: "lb-13", img: "assets/lookbook/160965.jpeg", caption: "TRIVÉ // Community & Crew" }
];
  const cards = lookbookItems.map(item =>
    `<div class="nw-look" onclick="document.getElementById('root-hoodies').scrollIntoView({behavior:'smooth'})"><img src="${item.img}" alt="${item.caption}" loading="lazy" onerror="if(!this.dataset.tried){this.dataset.tried='1';this.src=this.src.replace('.jpeg','.png');}else if(this.dataset.tried==='1'){this.dataset.tried='2';this.src=this.src.replace('.png','.jpg');}else{this.parentElement.style.display='none';}" /><span>${item.caption}</span></div>`
  ).join("");
  track.innerHTML = cards + cards;
}

function buildCard(p) {
  const cI = colorIdx[p.id] || 0;
  const sz = sizeIdx[p.id] || "L";
  const c = p.colors?.[cI] || { name: "Standard", hex: "#18181b", images: [""] };
  const b = c.images[0] || "";
  const f = c.images[1] || c.images[0] || "";
  const m = showFront ? f : b;
  const h = showFront ? b : f;
  const isSoon = (p.tag || "").toLowerCase().includes("coming soon");
  const sw = (p.colors || []).slice(0, 8).map((col, idx) =>
    `<button type="button" class="nw-swatch ${idx === cI ? "active" : ""}" style="background:${col.hex};" title="${col.name}" onclick="colorIdx['${p.id}']=${idx}; renderCatalogs();"></button>`
  ).join("");
  const sl = ["S", "M", "L", "XL", "XXL"].map(s =>
    `<button type="button" class="nw-size ${s === sz ? "active" : ""}" onclick="sizeIdx['${p.id}']='${s}'; renderCatalogs();">${s}</button>`
  ).join("");
  const gsmMatch = ((p.desc || "") + " " + (p.tag || "")).match(/(\d{3}(?:[–-]\d{3})?)\s*GSM/i);
  const fitMatch = (p.desc || "").match(/(boxy oversized|oversized|drop-shoulder|relaxed|wide-leg|cuffed)/i);
  const infoBits = [gsmMatch ? gsmMatch[1] + " GSM" : null, fitMatch ? fitMatch[1].replace(/^./, ch => ch.toUpperCase()) + " fit" : null, isSoon ? "Drop 03" : "COD available"].filter(Boolean);
  const infoLine = `<div style="font-size:12px;color:var(--ink-muted);margin:2px 0 4px;">${infoBits.join(" • ")}</div>`;
  const waText = encodeURIComponent(`Hi TRIVÉ! Mujhe ye order karna hai: ${p.name} — ₹${p.price}, Size ${sz}, Colour ${c.name}`);
  const actionBtn = isSoon
    ? `<button type="button" class="nw-add" disabled style="opacity:.55;cursor:not-allowed;">Coming Soon // Drop 03</button>`
    : `<button type="button" class="nw-add" onclick="addProd('${p.id}')">+ Add (${c.name} / ${sz})</button><a class="nw-wa-btn" href="https://wa.me/919202142350?text=${waText}" target="_blank" rel="noopener noreferrer">💬 Order on WhatsApp</a>`;
  return `<article class="nw-card" data-name="${p.name.toLowerCase()}" data-cat="${(p.category || "").toLowerCase().replace(/\s+/g, "")}"><div class="nw-img"><span class="nw-tag">${p.tag || "Drop 01"}</span><img src="${m}" alt="${p.name}" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.classList.add('loaded')" onmouseover="this.src='${h}'" onmouseout="this.src='${m}'" onclick="openProduct('${p.id}')" style="cursor:pointer;" /></div><div class="nw-body"><strong style="font-size:15px;cursor:pointer;" onclick="openProduct('${p.id}')">${p.name}</strong>${infoLine}<div style="margin:6px 0;"><strong style="font-size:16px;">₹${Number(p.price).toLocaleString("en-IN")}</strong>${p.originalPrice ? `<span style="text-decoration:line-through;color:var(--ink-muted);font-size:13px;margin-left:6px;">₹${Number(p.originalPrice).toLocaleString("en-IN")}</span>` : ""}</div><div class="nw-swatches">${sw}</div><div class="nw-sizes">${sl}</div>${actionBtn}</div></article>`;
}

function renderCatalogs() {
  if (typeof PRODUCTS === "undefined" || !Array.isArray(PRODUCTS)) return;
  const norm = p => (p.category || "").toLowerCase().replace(/\s+/g, "");

  const hoodieEl = document.getElementById("nw-hoodie-grid");
  const zipEl = document.getElementById("nw-zip-grid");
  const jacketEl = document.getElementById("nw-jacket-grid");
  const teeEl = document.getElementById("nw-tee-grid");
  const lowerEl = document.getElementById("nw-lower-grid");
  const shirtEl = document.getElementById("nw-shirt-grid");
  const soonIds = PRODUCTS.filter(p => (p.tag || "").toLowerCase().includes("coming soon")).slice(0, 3).map(p => p.id);
  const visible = p => !(p.tag || "").toLowerCase().includes("coming soon") || soonIds.includes(p.id);

  if (hoodieEl) hoodieEl.innerHTML = PRODUCTS.filter(p => norm(p) === "hoodie" && visible(p)).map(buildCard).join("");
  if (zipEl) zipEl.innerHTML = PRODUCTS.filter(p => ["ziphoodie", "zip-hoodie"].includes(norm(p)) && visible(p)).map(buildCard).join("");
  if (jacketEl) jacketEl.innerHTML = PRODUCTS.filter(p => norm(p) === "jacket" && visible(p)).map(buildCard).join("");
  if (teeEl) teeEl.innerHTML = PRODUCTS.filter(p => ["tshirt", "t-shirt", "sweatshirt"].includes(norm(p)) && visible(p)).map(buildCard).join("");
  if (shirtEl) shirtEl.innerHTML = PRODUCTS.filter(p => norm(p) === "shirt" && visible(p)).map(buildCard).join("");
  if (lowerEl) lowerEl.innerHTML = PRODUCTS.filter(p => ["lower", "lowerwear"].includes(norm(p)) && visible(p)).map(buildCard).join("");
  applyFilters();
}

function setSearch(v){searchQuery=(v||"").trim().toLowerCase();applyFilters();}
function setFilter(f,btn){activeFilter=f;document.querySelectorAll(".nw-chip").forEach(c=>c.classList.toggle("active",c===btn));applyFilters();if(f!=="all"){const map={hoodie:"root-hoodies",zip:"root-zip-hoodies",jacket:"root-jackets",tee:"root-tees",shirt:"root-shirts",lower:"root-lowerwear"};const el=document.getElementById(map[f]);if(el)el.scrollIntoView({behavior:"smooth"});}}
function catMatches(cat){
  if(activeFilter==="all")return true;
  if(activeFilter==="hoodie")return cat==="hoodie";
  if(activeFilter==="zip")return cat==="ziphoodie"||cat==="zip-hoodie";
  if(activeFilter==="jacket")return cat==="jacket";
  if(activeFilter==="tee")return cat==="tshirt"||cat==="t-shirt"||cat==="sweatshirt";
  if(activeFilter==="shirt")return cat==="shirt";
  if(activeFilter==="lower")return cat==="lower"||cat==="lowerwear";
  return true;
}
function applyFilters(){
  let anyVisible=false;
  document.querySelectorAll(".nw-card").forEach(card=>{
    const show=(!searchQuery||(card.dataset.name||"").includes(searchQuery))&&catMatches(card.dataset.cat||"");
    card.style.display=show?"":"none";
    if(show)anyVisible=true;
  });
  ["root-hoodies","root-zip-hoodies","root-jackets","root-tees","root-shirts","root-lowerwear"].forEach(id=>{
    const sec=document.getElementById(id);if(!sec)return;
    const has=[...sec.querySelectorAll(".nw-card")].some(c=>c.style.display!=="none");
    sec.style.display=has?"":"none";
  });
  const nr=document.getElementById("nw-no-results");
  if(nr)nr.style.display=anyVisible?"none":"block";
}

function addProd(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;const c=p.colors[colorIdx[id]||0]||p.colors[0],sz=sizeIdx[id]||"L",found=nwBag.find(i=>i.id===p.id&&i.color===c.name&&i.size===sz);if(found)found.quantity+=1;else nwBag.push({id:p.id,sku:p.sku,name:p.name,price:p.price,color:c.name,size:sz,image:c.images[0],quantity:1});saveBag();openBag()}
function updateCustomPreview(){const[l,p]=document.getElementById("cust-garment").value.split("|");const el=document.getElementById("cust-preview-txt");el.textContent=document.getElementById("cust-text").value||"BORN TO RULE";el.style.color=document.getElementById("cust-ink").value;document.getElementById("cust-price-lbl").textContent=`₹${p} (UPI Prepaid Only)`}
function addCustomToBag(){const[l,p]=document.getElementById("cust-garment").value.split("|");const txt=(document.getElementById("cust-text").value||"BORN TO RULE").trim();nwBag.push({id:"cust-"+Date.now(),sku:"TRV-CUSTOM-01",name:`${l} ["${txt}"]`,price:Number(p),color:"Bespoke UPI Only",size:document.getElementById("cust-size").value,image:"assets/Main/banner.svg",quantity:1});if(payMode==="COD")setPay("UPI");saveBag();openBag()}

function setPay(m) {
  if (m === "COD" && nwBag.some(i => i.sku === "TRV-CUSTOM-01")) {
    alert("Custom Atelier 1-of-1 pieces are available on UPI Prepaid only.");
    return;
  }
  payMode = m;
  document.getElementById("nw-pay-upi").className = m === "UPI" ? "nw-btn" : "nw-btn ghost";
  document.getElementById("nw-pay-cod").className = m === "COD" ? "nw-btn" : "nw-btn ghost";
  renderBag();
}

function saveBag(){localStorage.setItem("trive_cart",JSON.stringify(nwBag));localStorage.setItem("nw_trive_bag",JSON.stringify(nwBag));if(Array.isArray(window.cart)){window.cart.length=0;nwBag.forEach(i=>window.cart.push(i));}if(typeof window.updateCartUI==="function")window.updateCartUI();renderBag()}
function openBag(){renderBag();document.getElementById("nw-bag-modal").classList.add("open")}
function closeBag(){document.getElementById("nw-bag-modal").classList.remove("open")}
function removeItem(idx){nwBag.splice(idx,1);saveBag()}

function renderBag() {
  document.getElementById("nw-bag-count").textContent = nwBag.reduce((s, i) => s + (i.quantity || 1), 0);
  const sub = nwBag.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
  const fee = (payMode === "COD" && sub > 0) ? 149 : 0;
  const minCoupon = 2500;
  const rem = Math.max(0, minCoupon - sub);

  const promoHint = sub === 0
    ? ""
    : rem > 0
      ? `<div style="background:rgba(212,175,55,.12);border:1px solid var(--gold);color:var(--ink);padding:8px 12px;border-radius:10px;font-size:12px;margin-top:6px;">Ek aur add karo bhai — sirf <strong>₹${rem}</strong> aur, phir <strong>FIRST50 se ₹300 off</strong> milega (₹2,500+ par)</div>`
      : `<div style="background:rgba(37,211,102,.14);border:1px solid #25D366;color:var(--ink);padding:8px 12px;border-radius:10px;font-size:12px;margin-top:6px;">🎉 Badhaai ho! <strong>FIRST50 se ₹300 off</strong> milega — checkout par code lagana mat bhoolna!</div>`;

  document.getElementById("nw-bag-total").textContent = `Total: ₹${sub + fee}`;
  document.getElementById("nw-bag-list").innerHTML = (nwBag.length
    ? nwBag.map((i, idx) => `<div style="display:flex;justify-content:space-between;align-items:center;background:var(--bg-card);padding:10px;border-radius:10px;"><div><strong style="font-size:13px;">${i.name}</strong><div style="font-size:12px;color:var(--ink-muted);">${i.color} • ${i.size} × ${i.quantity || 1}</div></div><div style="display:flex;align-items:center;gap:10px;"><strong>₹${i.price * (i.quantity || 1)}</strong><button type="button" onclick="removeItem(${idx})" style="background:none;border:none;color:var(--vermilion);font-weight:700;cursor:pointer;">✕</button></div></div>`).join("")
    : '<p style="color:var(--ink-muted);font-size:14px;">Bag is empty.</p>') + promoHint;
  const coBtn=document.getElementById("nw-checkout-btn"); if(coBtn){coBtn.disabled=!nwBag.length; coBtn.textContent=nwBag.length?"Proceed to Checkout →":"Bag is empty"; coBtn.style.opacity=nwBag.length?"1":".45"; coBtn.style.cursor=nwBag.length?"pointer":"not-allowed";}
}

function openRealCheckout() {if (!nwBag.length) return;saveBag();localStorage.setItem("trive_pay_mode", payMode);window.location.href = "checkout.html";}
function notifyLowerwear(){const em=document.getElementById("nw-notify-email").value.trim();document.getElementById("nw-notify-msg").textContent=em?`Registered ${em} for Lowerwear early access.`:"Enter an email first."}
function openPolicy(k){const[t,b]=NW_DATA.policies[k]||["TRIVÉ",""];document.getElementById("nw-pol-title").textContent=t;document.getElementById("nw-pol-body").innerHTML=`<p>${b}</p>`;document.getElementById("nw-policy-modal").classList.add("open")}
function openTrackModal(){document.getElementById("nw-track-modal").classList.add("open")}


function escHtml(s){return String(s||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function openProduct(id){
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  const cI = colorIdx[p.id] || 0, sz = sizeIdx[p.id] || "L";
  const c = p.colors?.[cI] || {name:"Standard",images:[""]};
  const isSoon = (p.tag || "").toLowerCase().includes("coming soon");
  const gsmMatch = ((p.desc || "") + " " + (p.tag || "")).match(/(\d{3}(?:[–-]\d{3})?)\s*GSM/i);
  const sw = (p.colors || []).slice(0, 8).map((col, idx) => `<button type="button" class="nw-swatch ${idx===cI?"active":""}" style="background:${col.hex};" title="${escHtml(col.name)}" aria-label="${escHtml(col.name)}" onclick="colorIdx['${p.id}']=${idx}; renderCatalogs(); openProduct('${p.id}');"></button>`).join("");
  const sl = ["S","M","L","XL","XXL"].map(s => `<button type="button" class="nw-size ${s===sz?"active":""}" onclick="sizeIdx['${p.id}']='${s}'; renderCatalogs(); openProduct('${p.id}');">${s}</button>`).join("");
  document.getElementById("nw-product-body").innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;">
      <div><div class="nw-img nw-flip-wrap" style="border-radius:14px;cursor:pointer;" onclick="flipModalImage()" title="Tap karke front/back ghumao"><span class="nw-tag">${escHtml(p.tag || "Drop 01")}</span><img id="nw-modal-img" src="${c.images[0] || ""}" alt="${escHtml(p.name)}" class="loaded nw-flip-img" /><span id="nw-flip-label" class="nw-flip-label">Back view • tap karke ghumao 🔄</span></div><button type="button" class="nw-btn ghost" style="width:100%;margin-top:10px;" onclick="flipModalImage()">🔄 Front / Back Ghumao</button></div>
      <div>
        <strong style="font-size:20px;">${escHtml(p.name)}</strong>
        <div style="margin:8px 0;"><strong style="font-size:20px;">₹${Number(p.price).toLocaleString("en-IN")}</strong>${p.originalPrice ? `<span style="text-decoration:line-through;color:var(--ink-muted);margin-left:8px;">₹${Number(p.originalPrice).toLocaleString("en-IN")}</span>` : ""}</div>
        <p style="font-size:14px;color:var(--ink-muted);">${escHtml(p.desc || "")}</p>
        ${gsmMatch ? `<p style="font-size:13px;margin-top:8px;"><strong>Fabric:</strong> ${gsmMatch[1]} GSM</p>` : ""}
        <p style="font-size:13px;margin-top:4px;"><strong>Colour:</strong> ${escHtml(c.name)}</p>
        <div class="nw-swatches">${sw}</div>
        <p style="font-size:13px;"><strong>Size:</strong> ${sz} <span style="color:var(--ink-muted);">(boxy oversized fit — regular size lo, cleaner fit ke liye ek size down)</span></p>
        <div class="nw-sizes" style="margin-top:8px;">${sl}</div>
        <ul style="font-size:13px;color:var(--ink-muted);margin:10px 0 14px 18px;line-height:1.7;">
          <li>Dispatch 24–48 business hours • Delivery 5–7 business days</li>
          <li>COD available (+₹149) • UPI prepaid ₹0 fee</li>
          <li>7-day size exchange (unworn, tags intact)</li>
          <li>FIRST50: ₹300 off on ₹2,500+ orders</li>
        </ul>
        ${isSoon ? `<button type="button" class="nw-add" disabled style="opacity:.55;cursor:not-allowed;">Coming Soon // Drop 03</button>` : `<button type="button" class="nw-add" onclick="addProd('${p.id}'); closeProduct();">+ Add to Bag (${escHtml(c.name)} / ${sz})</button><a class="nw-wa-btn" style="margin-top:8px;padding:11px;" href="https://wa.me/919202142350?text=${encodeURIComponent(`Hi TRIVÉ! Mujhe ye order karna hai: ${p.name} — ₹${p.price}, Size ${sz}, Colour ${c.name}`)}" target="_blank" rel="noopener noreferrer">💬 Order on WhatsApp</a>`}
      </div>
    </div>`;
  document.getElementById("nw-product-modal").classList.add("open");
  modalImages = (c.images || []).filter(Boolean); modalImgIdx = 0;
  clearInterval(modalFlipTimer);
  if (modalImages.length > 1) modalFlipTimer = setInterval(flipModalImage, 2200);
}
let modalImages = [], modalImgIdx = 0, modalFlipTimer = null;
function flipModalImage(){
  if (!modalImages.length) return;
  modalImgIdx = (modalImgIdx + 1) % modalImages.length;
  const img = document.getElementById("nw-modal-img"), lbl = document.getElementById("nw-flip-label");
  if (!img) { clearInterval(modalFlipTimer); return; }
  img.classList.remove("nw-flipping"); void img.offsetWidth; img.classList.add("nw-flipping");
  setTimeout(() => { img.src = modalImages[modalImgIdx]; }, 180);
  if (lbl) lbl.textContent = (modalImgIdx === 0 ? "Back view" : "Front view") + " • tap karke ghumao 🔄";
}
function closeProduct(){clearInterval(modalFlipTimer);document.getElementById("nw-product-modal").classList.remove("open")}


/* TRIVÉ Wardrobe — pura look ek saath */
function findLookProduct(sub, cat){
  const buyable = p => !(p.tag || "").toLowerCase().includes("coming soon");
  return PRODUCTS.find(p => buyable(p) && p.name.toLowerCase().includes(sub.toLowerCase()))
      || PRODUCTS.find(p => buyable(p) && (p.category || "").toLowerCase() === cat);
}
function renderWardrobe(){
  const el = document.getElementById("root-wardrobe");
  if (!el || typeof PRODUCTS === "undefined") return;
  const looks = [
    { name: "Winter Beast Look", line: "Sardi wala scene — heavy hoodie, wide-leg comfort, pura beast mode. 🖤",
      items: [findLookProduct("Karan Arjun", "hoodie"), findLookProduct("Wide-Leg Sweatpants", "lower")] },
    { name: "Street Clean Look", line: "Zip upar, tee andar, joggers neeche — roz ka clean street fit, zero sochna.",
      items: [findLookProduct("S-Crest Archive", "zip-hoodie"), findLookProduct("Millionaire In Progress", "t-shirt"), findLookProduct("Signature Cuffed Joggers", "lower")] },
    { name: "Night Ride Look", line: "Varsity jacket aur heavy tee — raat ki ride, rooftop, sab chalega. 🏍️",
      items: [findLookProduct("Skull Archive", "jacket"), findLookProduct("Child of God", "t-shirt")] }
  ].map(l => ({ ...l, items: l.items.filter(Boolean) })).filter(l => l.items.length >= 2);
  if (!looks.length) { el.innerHTML = ""; return; }
  const cards = looks.map(look => {
    const total = look.items.reduce((s, p) => s + Number(p.price), 0);
    const ids = look.items.map(p => p.id).join(",");
    const thumbs = look.items.map(p => {
      const img = (p.colors && p.colors[0] && p.colors[0].images && p.colors[0].images[0]) || "";
      return `<div class="nw-look-item" onclick="openProduct('${p.id}')" title="${p.name}"><img src="${img}" alt="${p.name}" loading="lazy" decoding="async" onerror="this.style.display='none'" /><span class="nw-look-item-name">${p.name}</span><span class="nw-look-item-price">₹${Number(p.price).toLocaleString("en-IN")}</span></div>`;
    }).join('<span class="nw-look-plus">+</span>');
    const badge = total >= 2500 ? `<div class="nw-look-badge">🎉 FIRST50 se ₹300 off milega — checkout par code lagao</div>` : "";
    const waText = encodeURIComponent(`Hi TRIVÉ! Mujhe pura look order karna hai: ${look.name}\n` + look.items.map(p => `- ${p.name} — ₹${p.price}`).join("\n") + `\nTotal: ₹${total}\nSize main bata deta hoon.`);
    return `<article class="nw-look-card">
      <h3>${look.name}</h3>
      <p class="nw-look-line">${look.line}</p>
      <div class="nw-look-items">${thumbs}</div>
      ${badge}
      <div class="nw-look-total"><span>Pura look</span><strong>₹${total.toLocaleString("en-IN")}</strong></div>
      <p class="nw-look-note">Size L default jayega — bag mein change kar sakte ho, ya WhatsApp par bata do. COD available.</p>
      <button type="button" class="nw-add" onclick="addLook('${ids}')">🛍 Pura Look Bag Mein Daalo</button>
      <a class="nw-wa-btn" href="https://wa.me/919202142350?text=${waText}" target="_blank" rel="noopener noreferrer">💬 WhatsApp par Look Order Karo</a>
    </article>`;
  }).join("");
  el.innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">COMPLETE LOOKS • EK CLICK</span><h2>TRIVÉ WARDROBE</h2></div><span style="font-size:13px;color:var(--ink-muted);">Pura look, ek click — sochna band, pehenna shuru.</span></div><div class="nw-wardrobe-grid">${cards}</div></div>`;
}
function addLook(idsCsv){
  String(idsCsv).split(",").forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const c = (p.colors && p.colors[0]) || { name: "Standard", images: [""] };
    const sz = sizeIdx[id] || "L";
    const found = nwBag.find(i => i.id === p.id && i.color === c.name && i.size === sz);
    if (found) found.quantity += 1;
    else nwBag.push({ id: p.id, sku: p.sku, name: p.name, price: p.price, color: c.name, size: sz, image: c.images[0], quantity: 1 });
  });
  saveBag(); openBag();
}

mountShell();renderLookbook();renderWardrobe();renderCatalogs();renderBag();