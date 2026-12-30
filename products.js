// TRIVÉ Complete Product Catalog & Global State
const PRODUCTS = [
  {
    "id": "trophy-collector-hoodie-01",
    "name": "Trophy Collector // Heavyweight Hoodie",
    "price": 1699,
    "originalPrice": 2299,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-TRP-01",
    "tag": "Drop 01 // New Arrival",
    "desc": "Heavyweight white hoodie with trophy silhouettes across the chest and a bold back print: From Ticket Collector to Trophy Collector. Oversized streetwear fit with roomy hood and kangaroo pocket.",
    "colors": [
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/tagged/trophy-collector-back.svg",
          "assets/tagged/trophy-collector-front.svg"
        ]
      },
      {
        "name": "Bottle Green",
        "hex": "#14532d",
        "images": [
          "assets/tagged/trophy-collector-green-back.svg",
          "assets/tagged/trophy-collector-green-front.svg"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/tagged/trophy-collector-navy-back.svg",
          "assets/tagged/trophy-collector-navy-front.svg"
        ]
      },
      {
        "name": "Maroon",
        "hex": "#4a252c",
        "images": [
          "assets/tagged/trophy-collector-maroon-back.svg",
          "assets/tagged/trophy-collector-maroon-front.svg"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/tagged/trophy-collector-black-back.svg",
          "assets/tagged/trophy-collector-black-front.svg"
        ]
      }
    ]
  },
  {
    "id": "trive-crest-sweatshirt-01",
    "name": "TRIVÉ Crest // Sweatshirt",
    "price": 1299,
    "originalPrice": 1899,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-CREST-01",
    "tag": "Drop 01 // New Arrival",
    "desc": "Crewneck sweatshirt with a small TRIVÉ crest emblem on the chest. Clean minimal front, ribbed cuffs and hem, relaxed streetwear fit across six colourways.",
    "colors": [
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/tagged/crest-sweatshirt-lavender.svg"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/tagged/crest-sweatshirt-pink.svg"
        ]
      },
      {
        "name": "Maroon",
        "hex": "#4a252c",
        "images": [
          "assets/tagged/crest-sweatshirt-maroon.svg"
        ]
      },
      {
        "name": "Bottle Green",
        "hex": "#14532d",
        "images": [
          "assets/tagged/crest-sweatshirt-green.svg"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/tagged/crest-sweatshirt-navy.svg"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/tagged/crest-sweatshirt-black.svg"
        ]
      }
    ]
  },
  {
    "id": "deal-01",
    "name": "You Can't Please Everyone // Acid Wash Hoodie",
    "price": 1499,
    "originalPrice": 2099,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "UH62",
    "tag": "Deal for the Day",
    "desc": "300 GSM Heavyweight Cotton with lived-in acid wash finish. Oversized streetwear drape featuring dropped shoulders, roomy hood, and high-definition archival back screen print.",
    "colors": [
      {
        "name": "Washed Mineral Grey",
        "hex": "#2b2b2e",
        "images": [
          "assets/Hoodie%20acid/Grey.jpg",
          "assets/Hoodie%20acid/grey%20b.jpg"
        ]
      },
      {
        "name": "Washed Indigo Blue",
        "hex": "#263447",
        "images": [
          "assets/Hoodie%20acid/blue.jpg",
          "assets/Hoodie%20acid/blue%20b.jpg"
        ]
      },
      {
        "name": "Archival Maroon",
        "hex": "#472228",
        "images": [
          "assets/Hoodie%20acid/brown.jpg",
          "assets/Hoodie%20acid/brown%20b.jpg"
        ]
      }
    ]
  },
  {
    "id": "wabi-sabi-hoodie-01",
    "name": "Wabi Sabi // Minimalist Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-WSB-01",
    "tag": "Drop 01 // Zen Minimal",
    "desc": "Heavyweight fleece hoodie featuring minimal Wabi Sabi back typography first and clean monochrome front second across 3 pastel & pure colorways.",
    "colors": [
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/WABI_SABI/11.png",
          "assets/WABI_SABI/1.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/WABI_SABI/22.png",
          "assets/WABI_SABI/2.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/WABI_SABI/33.png",
          "assets/WABI_SABI/3.png"
        ]
      }
    ]
  },
  {
    "id": "break-the-pattern-hoodie-01",
    "name": "Break The Pattern // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-PTN-01",
    "tag": "Drop 01 // Statement Fleece",
    "desc": "Oversized heavyweight fleece hoodie featuring bold crimson BREAK THE PATTERN back graphic across 5 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/PATTERN/11.png",
          "assets/PATTERN/11.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/PATTERN/22.png",
          "assets/PATTERN/22.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/PATTERN/33.png",
          "assets/PATTERN/33.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/PATTERN/44.png",
          "assets/PATTERN/44.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/PATTERN/55.png",
          "assets/PATTERN/55.png"
        ]
      }
    ]
  },
  {
    "id": "who-cares-hoodie-01",
    "name": "Who Cares // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-WC-01",
    "tag": "Drop 01 // Statement Fleece",
    "desc": "Heavyweight fleece hoodie featuring bold WHO CARES back print first and clean monochrome front second across 5 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/WHO_CARES/11.png",
          "assets/WHO_CARES/1.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/WHO_CARES/22.png",
          "assets/WHO_CARES/2.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/WHO_CARES/33.png",
          "assets/WHO_CARES/3.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/WHO_CARES/44.png",
          "assets/WHO_CARES/4.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/WHO_CARES/55.png",
          "assets/WHO_CARES/5.png"
        ]
      }
    ]
  },
  {
    "id": "karan-arjun-01",
    "name": "Karan Arjun // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-KA-01",
    "tag": "Karan Arjun // Heavywear",
    "desc": "Heavyweight archival dark streetwear hoodie with high-definition custom graphics.",
    "colors": [
      {
        "name": "White/Cream",
        "hex": "#ffffff",
        "images": [
          "assets/tagged/karan-arjun-main-clean.svg",
          "assets/karan%20Arjun/Screenshot%202026-11-13%20163020.png"
        ]
      },
      {
        "name": "Graphic Off-White",
        "hex": "#f4f4f5",
        "images": [
          "assets/tagged/karan-arjun-main-clean.svg",
          "assets/karan%20Arjun/Screenshot%202026-11-13%20163020.png"
        ]
      }
    ]
  },
  {
    "id": "trive-bhairav-collection-hoodie",
    "name": "TRIVÉ Bhairav Collection Heavyweight Hoodie",
    "price": 1499,
    "originalPrice": 2099,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-BHR-01",
    "tag": "Archival Drop",
    "desc": "Heavyweight 400 GSM archival dark streetwear hoodie featuring the signature Bhairav graphic print on the back and minimal chest emblem. Engineered with a relaxed boxy fit, double-layered hood, and premium cotton fleece.",
    "colors": [
      {
        "name": "Black",
        "hex": "#121212",
        "images": [
          "assets/Bharav%20collection/Back_2_c_2.jpg",
          "assets/Bharav%20collection/Front_1_c_2.jpg"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#1b263b",
        "images": [
          "assets/Bharav%20collection/Back_2_c_3.jpg",
          "assets/Bharav%20collection/Front_1_c_3.jpg"
        ]
      },
      {
        "name": "Off-White",
        "hex": "#f5f2eb",
        "images": [
          "assets/Bharav%20collection/Back_2_c_61.jpg",
          "assets/Bharav%20collection/Front_1_c_61.jpg"
        ]
      },
      {
        "name": "White",
        "hex": "#ffffff",
        "images": [
          "assets/Bharav%20collection/Back_2_c_1.jpg",
          "assets/Bharav%20collection/Front_1_c_1.jpg"
        ]
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  },
  {
    "id": "krishn-01",
    "name": "Krishn // Archival Colorway Hoodie",
    "price": 1499,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-KRISHN-01",
    "tag": "Drop 01 // Full Palette",
    "desc": "Signature archival graphic hoodie available across 15 curated colorways with back artwork first and front view second.",
    "colors": [
      {
        "name": "White",
        "hex": "#f8fafc",
        "images": [
          "assets/KRISHN/Back_2_c_1.jpg",
          "assets/KRISHN/Front_1_c_1.jpg"
        ]
      },
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/KRISHN/Back_2_c_2.jpg",
          "assets/KRISHN/Front_1_c_2.jpg"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#1e293b",
        "images": [
          "assets/KRISHN/Back_2_c_3.jpg",
          "assets/KRISHN/Front_1_c_3.jpg"
        ]
      },
      {
        "name": "Charcoal Slate",
        "hex": "#9ca3af",
        "images": [
          "assets/KRISHN/Back_2_c_4.jpg",
          "assets/KRISHN/Front_1_c_4.jpg"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/KRISHN/Back_2_c_8.jpg",
          "assets/KRISHN/Front_1_c_8.jpg"
        ]
      },
      {
        "name": "Cobalt Blue",
        "hex": "#1d4ed8",
        "images": [
          "assets/KRISHN/Back_2_c_9.jpg",
          "assets/KRISHN/Front_1_c_9.jpg"
        ]
      },
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/KRISHN/Back_2_c_10.jpg",
          "assets/KRISHN/Front_1_c_10.jpg"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/KRISHN/Back_2_c_25.jpg",
          "assets/KRISHN/Front_1_c_25.jpg"
        ]
      },
      {
        "name": "Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/KRISHN/Back_2_c_41.jpg",
          "assets/KRISHN/Front_1_c_41.jpg"
        ]
      },
      {
        "name": "Mustard Ochre",
        "hex": "#ca8a04",
        "images": [
          "assets/KRISHN/Back_2_c_43.jpg",
          "assets/KRISHN/Front_1_c_43.jpg"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/KRISHN/Back_2_c_45.jpg",
          "assets/KRISHN/Front_1_c_45.jpg"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/KRISHN/Back_2_c_49.jpg",
          "assets/KRISHN/Front_1_c_49.jpg"
        ]
      },
      {
        "name": "Terracotta Rose",
        "hex": "#e11d48",
        "images": [
          "assets/KRISHN/Back_2_c_52.jpg",
          "assets/KRISHN/Front_1_c_52.jpg"
        ]
      },
      {
        "name": "Mint Sage",
        "hex": "#86efac",
        "images": [
          "assets/KRISHN/Back_2_c_53.jpg",
          "assets/KRISHN/Front_1_c_53.jpg"
        ]
      },
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/KRISHN/Back_2_c_54.jpg",
          "assets/KRISHN/Front_1_c_54.jpg"
        ]
      }
    ]
  },
  {
    "id": "biker-hoodie-01",
    "name": "Hypersport Biker Riding Hoodie",
    "price": 1499,
    "originalPrice": 2199,
    "gender": "men",
    "category": "hoodie",
    "sku": "TRV-BIKE-01",
    "tag": "Riding Armor // Heavy Fleece",
    "desc": "380 GSM Heavy Thermal Fleece built for long-distance motorcycle touring. Features reinforced elbow panels, high-wind structured hood, and reflective archival back graphics.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#141416",
        "images": [
          "assets/tagged/biker-main-clean.svg",
          "assets/hoodies/black%20front.png"
        ]
      },
      {
        "name": "Racing Green",
        "hex": "#1e382b",
        "images": [
          "assets/hoodies/green%20back.png",
          "assets/hoodies/green%20front.png"
        ]
      },
      {
        "name": "Touring Blue",
        "hex": "#263447",
        "images": [
          "assets/hoodies/blue%20back.png",
          "assets/hoodies/blue%20front.png"
        ]
      },
      {
        "name": "Chalk White",
        "hex": "#e4e4e7",
        "images": [
          "assets/hoodies/white%20back.png",
          "assets/hoodies/white%20front.png"
        ]
      }
    ]
  },
  {
    "id": "parth-hoodie-01",
    "name": "Parth Collection // Archival Hoodie",
    "price": 1799,
    "originalPrice": 2599,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-PRT-01",
    "tag": "Parth Collection // Archival Hoodie",
    "desc": "Premium fleece archival hoodie engineered with relaxed boxy fit and vibrant colorways.",
    "colors": [
      {
        "name": "White",
        "hex": "#f4f4f5",
        "images": [
          "assets/tagged/parth-main-clean.svg",
          "assets/Parth/Screenshot%202026-11-13%20162855.png"
        ]
      },
      {
        "name": "Ice Blue",
        "hex": "#7dd3fc",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20163004.png",
          "assets/Parth/Screenshot%202026-11-13%20162933.png"
        ]
      },
      {
        "name": "Mint Green",
        "hex": "#43d692",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20163000.png",
          "assets/Parth/Screenshot%202026-11-13%20162929.png"
        ]
      },
      {
        "name": "Dusty Rose / Coral",
        "hex": "#d97706",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20162956.png",
          "assets/Parth/Screenshot%202026-11-13%20162925.png"
        ]
      },
      {
        "name": "Lavender / Lilac",
        "hex": "#a78bfa",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20162952.png",
          "assets/Parth/Screenshot%202026-11-13%20162921.png"
        ]
      },
      {
        "name": "Soft Pink",
        "hex": "#f472b6",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20162948.png",
          "assets/Parth/Screenshot%202026-11-13%20162915.png"
        ]
      },
      {
        "name": "Grey",
        "hex": "#38393a",
        "images": [
          "assets/Parth/Screenshot%202026-11-13%20162944.png",
          "assets/Parth/Screenshot%202026-11-13%20162907.png"
        ]
      }
    ]
  },
  {
    "id": "office-wear-zip-01",
    "name": "TRIVÉ // Minimalist Office Wear Zip-Up Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "zip-hoodie",
    "sku": "TRV-OFF-ZIP-01",
    "tag": "Drop 01 // Essential Zipwear",
    "desc": "Clean heavyweight fleece full-zip hoodie with a minimalist TRIVÉ chest crest and solid monochrome back—tailored for everyday office, travel, and smart-street layering.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/OFFICE%20WEAR%20PLAIN/11.png",
          "assets/OFFICE%20WEAR%20PLAIN/1.png",
          "assets/OFFICE%20WEAR%20PLAIN/22.png",
          "assets/OFFICE%20WEAR%20PLAIN/2.png"
        ]
      }
    ]
  },
  {
    "id": "porsche-s-zip-01",
    "name": "S-Crest Archive // Heavy Zip-Up Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "zip-hoodie",
    "sku": "TRV-POR-ZIP-01",
    "tag": "Drop 01 // Archival Zipwear",
    "desc": "Full-zip heavyweight fleece hoodie featuring metallic S-emblem back artwork and minimal chest badge.",
    "colors": [
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/PORCHE/Screenshot%202026-11-26%20142307.png",
          "assets/PORCHE/Screenshot%202026-11-26%20142329.png"
        ]
      },
      {
        "name": "White",
        "hex": "#f8fafc",
        "images": [
          "assets/PORCHE/Screenshot%202026-11-26%20142300.png",
          "assets/PORCHE/Screenshot%202026-11-26%20142324.png"
        ]
      }
    ]
  },
  {
    "id": "punisher-jacket-01",
    "name": "Skull Archive // Contrast Varsity Jacket",
    "price": 1899,
    "originalPrice": 2799,
    "gender": "unisex",
    "category": "jacket",
    "sku": "TRV-JKT-01",
    "tag": "Drop 01 // Archival Outerwear",
    "desc": "Heavyweight fleece varsity jacket with contrast off-white sleeves, bold skull back emblem in front, and minimal TRIVÉ chest crest.",
    "colors": [
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/Punisher%20Jacket/Back_3_c_2.jpg",
          "assets/Punisher%20Jacket/Left_Pocket_1_c_2.jpg"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#1e293b",
        "images": [
          "assets/Punisher%20Jacket/Back_3_c_3.jpg",
          "assets/Punisher%20Jacket/Left_Pocket_1_c_3.jpg"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/Punisher%20Jacket/Back_3_c_8.jpg",
          "assets/Punisher%20Jacket/Left_Pocket_1_c_8.jpg"
        ]
      },
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/Punisher%20Jacket/Back_3_c_10.jpg",
          "assets/Punisher%20Jacket/Left_Pocket_1_c_10.jpg"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/Punisher%20Jacket/Back_3_c_25.jpg",
          "assets/Punisher%20Jacket/Left_Pocket_1_c_25.jpg"
        ]
      }
    ]
  },
  {
    "id": "porsche-gt-01",
    "name": "911 GT Archive // Archival Sweatshirt",
    "price": 1499,
    "originalPrice": 2099,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-POR-02",
    "tag": "Drop 01 // Archival Crewneck",
    "desc": "Heavyweight French terry crewneck featuring rear GT wing schematic in front and sports-car side-profile crest on the chest across 7 colorways.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#1b3626",
        "images": [
          "assets/PORCHE%202/11.png",
          "assets/PORCHE%202/1.png"
        ]
      },
      {
        "name": "Lavender Mist",
        "hex": "#c4b5fd",
        "images": [
          "assets/PORCHE%202/22.png",
          "assets/PORCHE%202/2.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/PORCHE%202/33.png",
          "assets/PORCHE%202/3.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/PORCHE%202/44.png",
          "assets/PORCHE%202/4.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/PORCHE%202/55.png",
          "assets/PORCHE%202/5.png"
        ]
      },
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/PORCHE%202/66.png",
          "assets/PORCHE%202/6.png"
        ]
      },
      {
        "name": "White",
        "hex": "#f8fafc",
        "images": [
          "assets/PORCHE%202/77.png",
          "assets/PORCHE%202/7.png"
        ]
      }
    ]
  },
  {
    "id": "lions-roar-01",
    "name": "Lions Roar // Sovereign Sweatshirt",
    "price": 1499,
    "originalPrice": 2099,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-LION-01",
    "tag": "Drop 01 // Archival Crewneck",
    "desc": "Oversized heavyweight sweatshirt featuring roaring lion archival back print first and tonal TRIVÉ chest wordmark second.",
    "colors": [
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/LION%20ROAR/44.png",
          "assets/LION%20ROAR/4.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#1b3626",
        "images": [
          "assets/LION%20ROAR/22.png",
          "assets/LION%20ROAR/2.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/LION%20ROAR/33.png",
          "assets/LION%20ROAR/3.png"
        ]
      },
      {
        "name": "White",
        "hex": "#f8fafc",
        "images": [
          "assets/LION%20ROAR/11.png",
          "assets/LION%20ROAR/1.png"
        ]
      }
    ]
  },
  {
    "id": "millionaire-acid-tee-01",
    "name": "Millionaire In Progress // Acid Wash Tee",
    "price": 999,
    "originalPrice": 1599,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-MIL-01",
    "tag": "Drop 01 // 240 GSM Acid Wash",
    "desc": "240 GSM mineral-washed oversized tee featuring Millionaire back graphic in front and bold MONEY chest typography on the back view across 5 colorways.",
    "colors": [
      {
        "name": "Washed Forest Green",
        "hex": "#1e382b",
        "images": [
          "assets/MILLIONER/11.png",
          "assets/MILLIONER/1.png"
        ]
      },
      {
        "name": "Washed Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/MILLIONER/22.png",
          "assets/MILLIONER/2.png"
        ]
      },
      {
        "name": "Washed Indigo Blue",
        "hex": "#263447",
        "images": [
          "assets/MILLIONER/33.png",
          "assets/MILLIONER/3.png"
        ]
      },
      {
        "name": "Archival Maroon",
        "hex": "#472228",
        "images": [
          "assets/MILLIONER/44.png",
          "assets/MILLIONER/4.png"
        ]
      },
      {
        "name": "Washed Mineral Grey",
        "hex": "#2b2b2e",
        "images": [
          "assets/MILLIONER/55.png",
          "assets/MILLIONER/5.png"
        ]
      }
    ]
  },
  {
    "id": "shiva-chakras-tee-01",
    "name": "Five Chakras of Shiva // Acid Wash Tee",
    "price": 999,
    "originalPrice": 1599,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-SHV-01",
    "tag": "Drop 01 // 240 GSM Acid Wash",
    "desc": "Heavyweight vintage mineral-wash cotton tee featuring sacred geometric Shiva & Five Chakras artwork across 4 colorways.",
    "colors": [
      {
        "name": "Washed Forest Green",
        "hex": "#1e382b",
        "images": [
          "assets/5%20Chakras%20of%20Shiva/1.png",
          "assets/5%20Chakras%20of%20Shiva/1.png"
        ]
      },
      {
        "name": "Washed Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/5%20Chakras%20of%20Shiva/2.png",
          "assets/5%20Chakras%20of%20Shiva/2.png"
        ]
      },
      {
        "name": "Washed Indigo Blue",
        "hex": "#263447",
        "images": [
          "assets/5%20Chakras%20of%20Shiva/3.png",
          "assets/5%20Chakras%20of%20Shiva/3.png"
        ]
      },
      {
        "name": "Archival Maroon",
        "hex": "#472228",
        "images": [
          "assets/5%20Chakras%20of%20Shiva/4.png",
          "assets/5%20Chakras%20of%20Shiva/4.png"
        ]
      }
    ]
  },
  {
    "id": "mohmaya-tee-01",
    "name": "Mohmaya // Oversized Tee",
    "price": 999,
    "originalPrice": 1599,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-MHM-01",
    "tag": "Mohmaya // Oversized",
    "desc": "240 GSM super combed cotton with bio-wash finish and dropped shoulders.",
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#27272a",
        "images": [
          "assets/mohmaya/Screenshot%202026-11-13%20163104.png",
          "assets/mohmaya/Screenshot%202026-11-13%20163122.png"
        ]
      },
      {
        "name": "Off-White",
        "hex": "#f4f4f5",
        "images": [
          "assets/mohmaya/Screenshot%202026-11-13%20163115.png",
          "assets/mohmaya/Screenshot%202026-11-13%20163134.png"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#263447",
        "images": [
          "assets/mohmaya/Screenshot%202026-11-13%20163107.png",
          "assets/mohmaya/Screenshot%202026-11-13%20163128.png"
        ]
      }
    ]
  },
  {
    "id": "spiritual-gangster-01",
    "name": "Spiritual Gangster // Graphic Tee",
    "price": 999,
    "originalPrice": 1599,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-SPG-01",
    "tag": "Spiritual Gangster // Graphic Tee",
    "desc": "Heavyweight graphic tee with high-definition chest and back print.",
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#27272a",
        "images": [
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162631.png",
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162609.png"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#263447",
        "images": [
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162652.png",
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162619.png"
        ]
      },
      {
        "name": "Light Grey",
        "hex": "#d4d4d8",
        "images": [
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162711.png",
          "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162627.png"
        ]
      }
    ]
  },
  {
    "id": "tee-01",
    "name": "Born to Reign // Legacy Edition Tee",
    "price": 1499,
    "originalPrice": 1999,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-TEE-01",
    "tag": "Legacy Edition // 240 GSM",
    "desc": "240 GSM Super Combed Cotton with Bio-Wash. Oversized boxy fit featuring the iconic Skeleton King 'Born to Reign' back print. Bio-washed and pre-shrunk.",
    "colors": [
      {
        "name": "Vintage Washed Black",
        "hex": "#141416",
        "images": [
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162035.png",
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20161951.png"
        ]
      },
      {
        "name": "Deep Burgundy",
        "hex": "#4a1525",
        "images": [
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162044.png",
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162006.png"
        ]
      },
      {
        "name": "Washed Indigo",
        "hex": "#19273c",
        "images": [
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162057.png",
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162307.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#1e382b",
        "images": [
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162104.png",
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162026.png"
        ]
      },
      {
        "name": "Vintage Olive",
        "hex": "#3b4d3c",
        "images": [
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162112.png",
          "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162017.png"
        ]
      }
    ]
  },
  {
    "id": "trive-wide-leg-lower-01",
    "name": "TRIVÉ // Archival Wide-Leg Sweatpants",
    "price": 1099,
    "originalPrice": 1799,
    "gender": "unisex",
    "category": "lower",
    "sku": "TRV-LOW-WIDE-01",
    "tag": "Drop 01 // Wide-Leg Terry",
    "desc": "Relaxed straight-leg 380 GSM French terry sweatpants with embroidered crimson crest and minimal TRIVÉ leg hit.",
    "colors": [
      {
        "name": "Obsidian Black",
        "hex": "#141416",
        "images": [
          "assets/Trive%20Lowerwear/black%201.png",
          "assets/Trive%20Lowerwear/black%202.png"
        ]
      },
      {
        "name": "Archival Cream",
        "hex": "#f5f2eb",
        "images": [
          "assets/Trive%20Lowerwear/white%201.png",
          "assets/Trive%20Lowerwear/white%202.png"
        ]
      }
    ]
  },
  {
    "id": "trive-cuffed-lower-02",
    "name": "TRIVÉ // Signature Cuffed Joggers",
    "price": 999,
    "originalPrice": 1699,
    "gender": "unisex",
    "category": "lower",
    "sku": "TRV-LOW-CUFF-01",
    "tag": "Drop 01 // Heavy Fleece",
    "desc": "Tapered-cuff heavyweight fleece joggers featuring minimal left-thigh TRIVÉ branding across 4 colorways.",
    "colors": [
      {
        "name": "Black",
        "hex": "#18181b",
        "images": [
          "assets/lower/Left_Pocket_1_c_2.jpg",
          "assets/lower/Left_Pocket_1_c_2.jpg"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/lower/default.jpg",
          "assets/lower/Left_Pocket_1_c_8.jpg"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#1e293b",
        "images": [
          "assets/lower/Left_Pocket_1_c_3.jpg",
          "assets/lower/Left_Pocket_1_c_3.jpg"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/lower/Left_Pocket_1_c_25.jpg",
          "assets/lower/Left_Pocket_1_c_25.jpg"
        ]
      }
    ]
  },
  {
    "id": "goku-tee-01",
    "name": "Anime Warrior // Oversized Heavy Tee",
    "price": 999,
    "originalPrice": 1599,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-GOKU-01",
    "tag": "Drop 01 // Archival Heavy Tee",
    "desc": "240 GSM oversized streetwear tee featuring full-back anime warrior artwork first and clean TRIVÉ front chest hit second.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/goku/1.png",
          "assets/goku/11.png"
        ]
      },
      {
        "name": "Chalk White",
        "hex": "#f8fafc",
        "images": [
          "assets/goku/2.png",
          "assets/goku/22.png"
        ]
      }
    ]
  },
  {
    "id": "spotify-hoodie-01",
    "name": "Now Playing // Archival Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-SPOT-01",
    "tag": "Drop 01 // Full Palette",
    "desc": "Heavyweight fleece hoodie featuring custom tracklist & waveform back print across 10 curated colorways.",
    "colors": [
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/spotify/3.png",
          "assets/spotify/3.png"
        ]
      },
      {
        "name": "Mint Sage",
        "hex": "#86efac",
        "images": [
          "assets/spotify/4.png",
          "assets/spotify/4.png"
        ]
      },
      {
        "name": "Terracotta Rose",
        "hex": "#e11d48",
        "images": [
          "assets/spotify/5.png",
          "assets/spotify/5.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/spotify/6.png",
          "assets/spotify/6.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/spotify/7.png",
          "assets/spotify/7.png"
        ]
      },
      {
        "name": "Mustard Ochre",
        "hex": "#ca8a04",
        "images": [
          "assets/spotify/8.png",
          "assets/spotify/8.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/spotify/9.png",
          "assets/spotify/9.png"
        ]
      },
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/spotify/10.png",
          "assets/spotify/10.png"
        ]
      },
      {
        "name": "Heather Grey",
        "hex": "#9ca3af",
        "images": [
          "assets/spotify/11.png",
          "assets/spotify/11.png"
        ]
      },
      {
        "name": "Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/spotify/12.png",
          "assets/spotify/12.png"
        ]
      }
    ]
  },
  {
    "id": "supra-hoodie-01",
    "name": "MK4 Legend // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-SUP-01",
    "tag": "Drop 01 // JDM Archive",
    "desc": "Heavyweight fleece hoodie featuring high-contrast crimson MK4 back graphic first and JDM spec chest emblem second across 10 colorways.",
    "colors": [
      {
        "name": "Cobalt Blue",
        "hex": "#1d4ed8",
        "images": [
          "assets/tagged/supra-main-clean.svg",
          "assets/SUPRAAA/11.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/SUPRAAA/2.png",
          "assets/SUPRAAA/22.png"
        ]
      },
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/SUPRAAA/3.png",
          "assets/SUPRAAA/33.png"
        ]
      },
      {
        "name": "Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/SUPRAAA/4.png",
          "assets/SUPRAAA/44.png"
        ]
      },
      {
        "name": "Heather Grey",
        "hex": "#9ca3af",
        "images": [
          "assets/SUPRAAA/5.png",
          "assets/SUPRAAA/55.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/SUPRAAA/6.png",
          "assets/SUPRAAA/66.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/SUPRAAA/7.png",
          "assets/SUPRAAA/77.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/SUPRAAA/8.png",
          "assets/SUPRAAA/88.png"
        ]
      },
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/SUPRAAA/9.png",
          "assets/SUPRAAA/99.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/SUPRAAA/10.png",
          "assets/SUPRAAA/1010.png"
        ]
      }
    ]
  },
  {
    "id": "karma-hoodie-01",
    "name": "Karma Is Like A // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-KRM-01",
    "tag": "Drop 01 // Archival Heavywear",
    "desc": "Oversized heavyweight fleece hoodie featuring bold typographic Karma back print across 9 colorways.",
    "colors": [
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/KARMA/1.png",
          "assets/KARMA/1.png"
        ]
      },
      {
        "name": "Powder Blue",
        "hex": "#7dd3fc",
        "images": [
          "assets/KARMA/2.png",
          "assets/KARMA/2.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/KARMA/3.png",
          "assets/KARMA/3.png"
        ]
      },
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/KARMA/4.png",
          "assets/KARMA/4.png"
        ]
      },
      {
        "name": "Olive Drab",
        "hex": "#4d5d3b",
        "images": [
          "assets/KARMA/5.png",
          "assets/KARMA/5.png"
        ]
      },
      {
        "name": "Heather Grey",
        "hex": "#9ca3af",
        "images": [
          "assets/KARMA/6.png",
          "assets/KARMA/6.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/KARMA/7.png",
          "assets/KARMA/7.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/KARMA/8.png",
          "assets/KARMA/8.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/KARMA/9.png",
          "assets/KARMA/9.png"
        ]
      }
    ]
  },
  {
    "id": "vodka-hoodie-01",
    "name": "Vodka Vintage Poster // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-VDK-01",
    "tag": "Drop 01 // Retro Poster Series",
    "desc": "Heavyweight streetwear fleece hoodie featuring vintage illustrated Vodka poster back graphic across 8 colorways.",
    "colors": [
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/VODKA/1.png",
          "assets/VODKA/1.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/VODKA/2.png",
          "assets/VODKA/2.png"
        ]
      },
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/VODKA/3.png",
          "assets/VODKA/3.png"
        ]
      },
      {
        "name": "Heather Grey",
        "hex": "#9ca3af",
        "images": [
          "assets/VODKA/4.png",
          "assets/VODKA/4.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/VODKA/5.png",
          "assets/VODKA/5.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/VODKA/6.png",
          "assets/VODKA/6.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/VODKA/7.png",
          "assets/VODKA/7.png"
        ]
      },
      {
        "name": "Crimson Red",
        "hex": "#b91c1c",
        "images": [
          "assets/VODKA/8.png",
          "assets/VODKA/8.png"
        ]
      }
    ]
  },
  {
    "id": "caffeine-hoodie-01",
    "name": "Caffeine & Chaos // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-CAF-01",
    "tag": "Drop 01 // Archival Heavywear",
    "desc": "Heavyweight fleece hoodie featuring bold crimson graphic back artwork first and clean TRIVÉ chest badge second across 5 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/CAFFINE/11.png",
          "assets/CAFFINE/5.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/CAFFINE/22.png",
          "assets/CAFFINE/1.png"
        ]
      },
      {
        "name": "Sky Ice",
        "hex": "#93c5fd",
        "images": [
          "assets/CAFFINE/33.png",
          "assets/CAFFINE/2.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/CAFFINE/44.png",
          "assets/CAFFINE/3.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/CAFFINE/55.png",
          "assets/CAFFINE/4.png"
        ]
      }
    ]
  },
  {
    "id": "make-money-hoodie-01",
    "name": "Make Money // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-MM-01",
    "tag": "Drop 01 // Statement Fleece",
    "desc": "Oversized heavyweight fleece hoodie featuring statement back typography first and minimal TRIVÉ chest emblem second across 7 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/MAKE_MONEY/11.png",
          "assets/MAKE_MONEY/1.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/MAKE_MONEY/22.png",
          "assets/MAKE_MONEY/2.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/MAKE_MONEY/33.png",
          "assets/MAKE_MONEY/3.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/MAKE_MONEY/44.png",
          "assets/MAKE_MONEY/4.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/MAKE_MONEY/55.png",
          "assets/MAKE_MONEY/5.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/MAKE_MONEY/66.png",
          "assets/MAKE_MONEY/6.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/MAKE_MONEY/77.png",
          "assets/MAKE_MONEY/7.png"
        ]
      }
    ]
  },
  {
    "id": "money-follows-hoodie-01",
    "name": "Money Follows Passion // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-MFP-01",
    "tag": "Drop 01 // Archival Heavywear",
    "desc": "Heavyweight streetwear fleece hoodie featuring vertical MONEY FOLLOWS PASSION spine typography across 7 colorways.",
    "colors": [
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/MONEY_FOLLOWS/1.png",
          "assets/MONEY_FOLLOWS/1.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/MONEY_FOLLOWS/2.png",
          "assets/MONEY_FOLLOWS/2.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/MONEY_FOLLOWS/3.png",
          "assets/MONEY_FOLLOWS/3.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/MONEY_FOLLOWS/4.png",
          "assets/MONEY_FOLLOWS/4.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/MONEY_FOLLOWS/5.png",
          "assets/MONEY_FOLLOWS/5.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/MONEY_FOLLOWS/6.png",
          "assets/MONEY_FOLLOWS/6.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/MONEY_FOLLOWS/7.png",
          "assets/MONEY_FOLLOWS/7.png"
        ]
      }
    ]
  },
  {
    "id": "samurai-hoodie-01",
    "name": "Ronin Archive // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-RON-01",
    "tag": "Drop 01 // Archival Heavywear",
    "desc": "Heavyweight fleece hoodie featuring detailed Samurai & crimson calligraphy back graphic first and minimal TRIVÉ chest emblem second across 4 dark colorways.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/tagged/samurai-main-clean.svg",
          "assets/HOODIE/1.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/HOODIE/33.png",
          "assets/HOODIE/3.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/HOODIE/44.png",
          "assets/HOODIE/4.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/HOODIE/55.png",
          "assets/HOODIE/5.png"
        ]
      }
    ]
  },
  {
    "id": "civic-hoodie-01",
    "name": "Type-R Street // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-CVC-01",
    "tag": "Drop 01 // JDM Archive",
    "desc": "Heavyweight streetwear hoodie featuring stacked crimson JDM back graphic first and front chest emblem second across 7 colorways.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/CIVIC/11.png",
          "assets/CIVIC/1.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/CIVIC/22.png",
          "assets/CIVIC/2.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/CIVIC/33.png",
          "assets/CIVIC/3.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/CIVIC/44.png",
          "assets/CIVIC/4.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/CIVIC/55.png",
          "assets/CIVIC/5.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/CIVIC/66.png",
          "assets/CIVIC/6.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/CIVIC/77.png",
          "assets/CIVIC/7.png"
        ]
      }
    ]
  },
  {
    "id": "anime-sweatshirt-01",
    "name": "Wandering Blade // Archival Sweatshirt",
    "price": 1499,
    "originalPrice": 2099,
    "gender": "unisex",
    "category": "t-shirt",
    "sku": "TRV-ANM-01",
    "tag": "Drop 01 // Archival Crewneck",
    "desc": "Heavyweight French terry crewneck featuring wandering ronin back artwork first and minimal TRIVÉ chest emblem second across 5 colorways.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/ANIME/11.png",
          "assets/ANIME/1.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/ANIME/22.png",
          "assets/ANIME/2.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/ANIME/44.png",
          "assets/ANIME/4.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/ANIME/55.png",
          "assets/ANIME/5.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/ANIME/66.png",
          "assets/ANIME/6.png"
        ]
      }
    ]
  },
  {
    "id": "skate-buzz-hoodie-01",
    "name": "Skate Buzz // Heavyweight Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-BUZ-01",
    "tag": "Drop 01 // Street Culture",
    "desc": "Oversized heavyweight fleece hoodie featuring crimson SKATE BUZZ back graphic first and TRIVÉ chest emblem second across 5 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/BUZZ/11.png",
          "assets/BUZZ/1.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/BUZZ/22.png",
          "assets/BUZZ/2.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/BUZZ/33.png",
          "assets/BUZZ/3.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/BUZZ/55.png",
          "assets/BUZZ/5.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/BUZZ/66.png",
          "assets/BUZZ/6.png"
        ]
      }
    ]
  },
  {
    "id": "main-character-hoodie-01",
    "name": "Main Character // Clapperboard Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-MC-01",
    "tag": "Drop 01 // Cinema Series",
    "desc": "Heavyweight streetwear fleece hoodie featuring crimson MAIN CHARACTER cinema clapperboard back print across 7 colorways.",
    "colors": [
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/MAIN_H/11.png",
          "assets/MAIN_H/11.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/MAIN_H/22.png",
          "assets/MAIN_H/22.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/MAIN_H/33.png",
          "assets/MAIN_H/33.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/MAIN_H/44.png",
          "assets/MAIN_H/44.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/MAIN_H/55.png",
          "assets/MAIN_H/55.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/MAIN_H/66.png",
          "assets/MAIN_H/66.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/MAIN_H/77.png",
          "assets/MAIN_H/77.png"
        ]
      }
    ]
  },
  {
    "id": "cherrie-latina-hoodie-01",
    "name": "Cherrie // Latina Mami Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "women",
    "category": "hoodie",
    "sku": "TRV-CHR-01",
    "tag": "Drop 01 // Women's Archive",
    "desc": "Heavyweight fleece hoodie featuring glossy crimson Cherrie back artwork first and retro Latina Mami front graphic second across 7 colorways.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/tagged/cherrie-main-enhanced.svg",
          "assets/CHERRY/1.png"
        ]
      },
      {
        "name": "Lavender Lilac",
        "hex": "#c4b5fd",
        "images": [
          "assets/CHERRY/22.png",
          "assets/CHERRY/2.png"
        ]
      },
      {
        "name": "Blush Pink",
        "hex": "#f9a8d4",
        "images": [
          "assets/CHERRY/33.png",
          "assets/CHERRY/3.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/CHERRY/44.png",
          "assets/CHERRY/4.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/CHERRY/55.png",
          "assets/CHERRY/5.png"
        ]
      },
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/CHERRY/66.png",
          "assets/CHERRY/6.png"
        ]
      },
      {
        "name": "Pure White",
        "hex": "#f8fafc",
        "images": [
          "assets/CHERRY/77.png",
          "assets/CHERRY/7.png"
        ]
      }
    ]
  },
  {
    "id": "inner-peace-hoodie-01",
    "name": "Inner Peace // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-INR-01",
    "tag": "New Drop // Archival Fleece",
    "desc": "Oversized heavyweight hoodie with minimal chest crest and detailed Inner Peace back artwork. Built for structured street drape.",
    "colors": [
      {
        "name": "Black",
        "hex": "#1a1a1a",
        "images": [
          "assets/Inner%20Peace/11.png",
          "assets/Inner%20Peace/1.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#1f3a2a",
        "images": [
          "assets/Inner%20Peace/22.png",
          "assets/Inner%20Peace/2.png"
        ]
      },
      {
        "name": "Navy Blue",
        "hex": "#25344d",
        "images": [
          "assets/Inner%20Peace/33.png",
          "assets/Inner%20Peace/3.png"
        ]
      },
      {
        "name": "Maroon",
        "hex": "#4a252c",
        "images": [
          "assets/Inner%20Peace/4.png"
        ]
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  },
  {
    "id": "butterfly-hoodie-01",
    "name": "Butterfly // Heavy Hoodie",
    "price": 1599,
    "originalPrice": 2199,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-BFL-01",
    "tag": "New Drop // Archival Fleece",
    "desc": "Minimalist heavyweight hoodie featuring split botanical butterfly artwork. Soft fleece interior with a relaxed oversized fit.",
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#1f3a2a",
        "images": [
          "assets/tagged/butterfly-main-enhanced.svg"
        ]
      },
      {
        "name": "Lavender",
        "hex": "#cfc9df",
        "images": [
          "assets/ButterFly/33.png"
        ]
      },
      {
        "name": "Baby Pink",
        "hex": "#ecd5e0",
        "images": [
          "assets/ButterFly/11.png"
        ]
      },
      {
        "name": "Maroon",
        "hex": "#4a252c",
        "images": [
          "assets/ButterFly/44.png"
        ]
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  },
  {
    "id": "drunkk-varsity-01",
    "name": "You Might Be Drunk // Contrast Varsity Jacket",
    "price": 1899,
    "originalPrice": 2799,
    "gender": "unisex",
    "category": "jacket",
    "sku": "TRV-DRK-JKT-01",
    "tag": "New Drop // Archival Outerwear",
    "desc": "Heavyweight contrast varsity jacket featuring layered YOU MIGHT BE DRUNK back typography and minimal TRIVÉ monogram chest crest across 4 colorways.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#18181b",
        "images": [
          "assets/Drunkk/11.png",
          "assets/Drunkk/1.png"
        ]
      },
      {
        "name": "Forest Green",
        "hex": "#14532d",
        "images": [
          "assets/Drunkk/22.png",
          "assets/Drunkk/2.png"
        ]
      },
      {
        "name": "Midnight Navy",
        "hex": "#1e293b",
        "images": [
          "assets/Drunkk/33.png",
          "assets/Drunkk/3.png"
        ]
      },
      {
        "name": "Burgundy Wine",
        "hex": "#4c0519",
        "images": [
          "assets/Drunkk/44.png",
          "assets/Drunkk/4.png"
        ]
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ]
  },
  {
    "id": "tee-02",
    "name": "Sub-Zero Oversized Tee",
    "price": 1599,
    "originalPrice": 1999,
    "gender": "women",
    "category": "t-shirt",
    "sku": "TRV-TEE-W01",
    "tag": "Coming Soon // Drop 03",
    "desc": "260 GSM Ultra-Soft Biowashed Cotton. Clean dropped silhouette crafted for contemporary street drape.",
    "colors": [
      {
        "name": "Chalk White",
        "hex": "#e4e4e7",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "shirt-01",
    "name": "Tactical Boxy Overshirt",
    "price": 1899,
    "originalPrice": 2499,
    "gender": "men",
    "category": "shirt",
    "sku": "TRV-SHT-01",
    "tag": "Coming Soon // Drop 03",
    "desc": "Heavyweight Cotton Twill. Relaxed Cuban collar with twin chest cargo pockets and matte tonal buttons.",
    "colors": [
      {
        "name": "Dark Slate",
        "hex": "#1f2937",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "shirt-02",
    "name": "Archival Drape Resort Shirt",
    "price": 1799,
    "originalPrice": 2399,
    "gender": "women",
    "category": "shirt",
    "sku": "TRV-SHT-W01",
    "tag": "Coming Soon // Drop 03",
    "desc": "Rayon-Tencel blended relaxed resort shirt with minimal collar geometry and tailored vented side hems.",
    "colors": [
      {
        "name": "Natural Ecru",
        "hex": "#d6d3d1",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "lower-01",
    "name": "Heavy Terry Archival Sweatpants",
    "price": 1699,
    "originalPrice": 2299,
    "gender": "men",
    "category": "lower",
    "sku": "TRV-LOW-01",
    "tag": "Coming Soon // Drop 03",
    "desc": "380 GSM Heavy French Terry with extended contrast drawstrings, deep zip pockets, and straight ankle cuffs.",
    "colors": [
      {
        "name": "Washed Charcoal",
        "hex": "#27272a",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "lower-02",
    "name": "Wide-Leg Minimalist Track Pant",
    "price": 1699,
    "originalPrice": 2299,
    "gender": "women",
    "category": "lower",
    "sku": "TRV-LOW-W01",
    "tag": "Coming Soon // Drop 03",
    "desc": "High-waisted wide-leg straight trousers with concealed drawstrings and breathable structure.",
    "colors": [
      {
        "name": "Obsidian Black",
        "hex": "#09090b",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "drop-porsche-01",
    "name": "Need Money For The Dream // Heavy Hoodie",
    "price": 2299,
    "originalPrice": 2999,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-DRP-01",
    "tag": "Coming Soon // Drop 03",
    "desc": "380 GSM Heavy Thermal Fleece. Features minimalist chest crest branding and high-definition \"Need Money For The Dream\" archival back graphics.",
    "colors": [
      {
        "name": "Chalk White",
        "hex": "#e4e4e7",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "drop-boss-02",
    "name": "Success & Power // Heavyweight Hoodie",
    "price": 2299,
    "originalPrice": 2999,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-DRP-02",
    "tag": "Coming Soon // Drop 03",
    "desc": "380 GSM Jet Black French Terry. Detailed gold-ring hand graphic on the chest and high-contrast expressive portrait back print.",
    "colors": [
      {
        "name": "Onyx Black",
        "hex": "#141416",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  },
  {
    "id": "drop-crosshair-04",
    "name": "Crosshair Underground // Heavy Hoodie",
    "price": 2199,
    "originalPrice": 2899,
    "gender": "unisex",
    "category": "hoodie",
    "sku": "TRV-DRP-04",
    "tag": "Coming Soon // Drop 03",
    "desc": "380 GSM premium fleece featuring a precise red target chest hit and distressed collage back graphic.",
    "colors": [
      {
        "name": "Chalk White",
        "hex": "#e4e4e7",
        "images": [
          "assets/soonnn.png",
          "assets/soonnn.png"
        ]
      }
    ]
  }
];
