let showFront = false, payMode = "UPI";
let searchQuery = "", activeFilter = "all";
const colorIdx = {}, sizeIdx = {};
function safeParse(v,f){try{const x=JSON.parse(v||"");return x==null?f:x;}catch(e){return f;}}
let nwBag = safeParse(localStorage.getItem("trive_cart") || localStorage.getItem("nw_trive_bag"), []);
if(!Array.isArray(nwBag)) nwBag=[];
const NW_OPTIMIZED_IMAGES={
 "assets/hoodies/black%20back.png":"assets/optimized/biker-black-back.svg",
 "assets/hoodies/black%20front.png":"assets/optimized/biker-black-front.svg",
 "assets/hoodies/blue%20back.png":"assets/optimized/biker-blue-back.svg",
 "assets/hoodies/blue%20front.png":"assets/optimized/biker-blue-front.svg",
 "assets/hoodies/green%20back.png":"assets/optimized/biker-green-back.svg",
 "assets/hoodies/green%20front.png":"assets/optimized/biker-green-front.svg",
 "assets/hoodies/white%20back.png":"assets/optimized/biker-white-back.svg",
 "assets/hoodies/white%20front.png":"assets/optimized/biker-white-front.svg",
 "assets/WABI_SABI/11.png":"assets/optimized/r8-2e1a5e4ce8.svg",
 "assets/WABI_SABI/1.png":"assets/optimized/r8-9ffb8b5b8c.svg",
 "assets/PATTERN/11.png":"assets/optimized/r8-33efc35e96.svg",
 "assets/SEXY/1.png":"assets/optimized/r8-263ea91892.svg",
 "assets/karan%20Arjun/Screenshot%202026-11-13%20163032.png":"assets/optimized/r8-f74fdf4025.svg",
 "assets/karan%20Arjun/Screenshot%202026-11-13%20163020.png":"assets/optimized/r8-4164494618.svg",
 "assets/Parth/Screenshot%202026-11-13%20162937.png":"assets/optimized/r8-fc6bb8ff5e.svg",
 "assets/Parth/Screenshot%202026-11-13%20162855.png":"assets/optimized/r8-c75d12a40f.svg",
 "assets/Punisher%20Jacket/Back_3_c_2.jpg":"assets/optimized/r8-230a34b636.svg",
 "assets/PORCHE%202/11.png":"assets/optimized/r8-260c7310ef.svg",
 "assets/PORCHE%202/1.png":"assets/optimized/r8-cc1e4aa3ed.svg",
 "assets/LION%20ROAR/44.png":"assets/optimized/r8-433db740f2.svg",
 "assets/MILLIONER/11.png":"assets/optimized/r8-b436acc57d.svg",
 "assets/MILLIONER/1.png":"assets/optimized/r8-8db6912c64.svg",
 "assets/5%20Chakras%20of%20Shiva/1.png":"assets/optimized/r8-adbe08344e.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162035.png":"assets/optimized/r8-92602413a6.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20161951.png":"assets/optimized/r8-15081b85cc.svg",
 "assets/Malboro/1.png":"assets/optimized/r8-1af1e735cf.svg",
 "assets/Malboro/11.png":"assets/optimized/r8-ce4060a705.svg",
 "assets/Shivaay/1.png":"assets/optimized/r8-badaed8c0f.svg",
 "assets/Shivaay/11.png":"assets/optimized/r8-6252a01148.svg",
 "assets/spotify/3.png":"assets/optimized/r8-2d04a67e27.svg",
 "assets/SUPRAAA/1.png":"assets/optimized/r8-d704d98d3e.svg",
 "assets/SUPRAAA/11.png":"assets/optimized/r8-9235f6d88e.svg",
 "assets/KARMA/1.png":"assets/optimized/r8-d01b75da37.svg",
 "assets/VODKA/1.png":"assets/optimized/r8-ee6f3b6f0d.svg",
 "assets/MAKE_MONEY/1.png":"assets/optimized/r8-82acdda5e5.svg",
 "assets/MONEY_FOLLOWS/1.png":"assets/optimized/r8-50452a57d6.svg",
 "assets/HOODIE/11.png":"assets/optimized/r8-e553377dfd.svg",
 "assets/HOODIE/1.png":"assets/optimized/r8-682aeed327.svg",
 "assets/CIVIC/11.png":"assets/optimized/r8-3995d33e21.svg",
 "assets/CIVIC/1.png":"assets/optimized/r8-94b3cf1d4f.svg",
 "assets/ANIME/11.png":"assets/optimized/r8-6337c383bb.svg",
 "assets/ANIME/1.png":"assets/optimized/r8-96e9f72801.svg",
 "assets/JAGANNATH_JACKET/11.png":"assets/optimized/r8-e6bd0c6010.svg",
 "assets/BUZZ/1.png":"assets/optimized/r8-a693667a48.svg",
 "assets/MAIN_H/11.png":"assets/optimized/r8-75fd1ad782.svg",
 "assets/CHERRY/11.png":"assets/optimized/r8-e646142854.svg",
 "assets/CHERRY/1.png":"assets/optimized/r8-c13416e0aa.svg",
 "assets/ButterFly/22.png":"assets/optimized/r8-7980957c3d.svg",
 "assets/Votkaa/11.png":"assets/optimized/r8-907ac68ce0.svg",
 "assets/Drunkk/11.png":"assets/optimized/r8-0a9c579714.svg",
 "assets/Drunkk/1.png":"assets/optimized/r8-d4a1596f57.svg",
 "assets/5%20Chakras%20of%20Shiva/2.png":"assets/optimized/r9-0f3d402805.svg",
 "assets/5%20Chakras%20of%20Shiva/3.png":"assets/optimized/r9-e0fbbcc2bf.svg",
 "assets/5%20Chakras%20of%20Shiva/4.png":"assets/optimized/r9-3705999fc7.svg",
 "assets/ANIME/2.png":"assets/optimized/r9-9240772b4e.svg",
 "assets/ANIME/22.png":"assets/optimized/r9-30877a4543.svg",
 "assets/ANIME/4.png":"assets/optimized/r9-c763b04c39.svg",
 "assets/ANIME/44.png":"assets/optimized/r9-183bc812c9.svg",
 "assets/ANIME/5.png":"assets/optimized/r9-dfa55a4396.svg",
 "assets/ANIME/55.png":"assets/optimized/r9-54b04ae9de.svg",
 "assets/ANIME/66.png":"assets/optimized/r9-a791a1c61b.svg",
 "assets/BUZZ/11.png":"assets/optimized/r9-90b1816d35.svg",
 "assets/BUZZ/2.png":"assets/optimized/r9-17dd1146fa.svg",
 "assets/BUZZ/22.png":"assets/optimized/r9-f57d1edc93.svg",
 "assets/BUZZ/3.png":"assets/optimized/r9-4b00f1287e.svg",
 "assets/BUZZ/33.png":"assets/optimized/r9-d5b728f346.svg",
 "assets/BUZZ/5.png":"assets/optimized/r9-48f58ca1e8.svg",
 "assets/BUZZ/55.png":"assets/optimized/r9-cf7971a35b.svg",
 "assets/BUZZ/6.png":"assets/optimized/r9-02001b1993.svg",
 "assets/BUZZ/66.png":"assets/optimized/r9-95dcffee4f.svg",
 "assets/Bharav%20collection/Back_2_c_2.jpg":"assets/optimized/r9-729a41be9c.svg",
 "assets/Bharav%20collection/Back_2_c_3.jpg":"assets/optimized/r9-794c2aedae.svg",
 "assets/Bharav%20collection/Back_2_c_61.jpg":"assets/optimized/r9-9dc18e3f14.svg",
 "assets/Bharav%20collection/Front_1_c_1.jpg":"assets/optimized/r9-65161dc845.svg",
 "assets/Bharav%20collection/Front_1_c_3.jpg":"assets/optimized/r9-b3ad564483.svg",
 "assets/Bharav%20collection/Front_1_c_61.jpg":"assets/optimized/r9-4a7f72d5dd.svg",
 "assets/ButterFly/11.png":"assets/optimized/r9-602087caa1.svg",
 "assets/ButterFly/33.png":"assets/optimized/r9-b9697b3897.svg",
 "assets/ButterFly/44.png":"assets/optimized/r9-eb853a7f45.svg",
 "assets/CAFFINE/1.png":"assets/optimized/r9-9914b7c0c5.svg",
 "assets/CAFFINE/11.png":"assets/optimized/r9-ee9d30ed6e.svg",
 "assets/CAFFINE/2.png":"assets/optimized/r9-1dee8f9377.svg",
 "assets/CAFFINE/22.png":"assets/optimized/r9-8fdf58979a.svg",
 "assets/CAFFINE/3.png":"assets/optimized/r9-b9aeb17615.svg",
 "assets/CAFFINE/33.png":"assets/optimized/r9-4bf56e70ff.svg",
 "assets/CAFFINE/4.png":"assets/optimized/r9-993f4153bb.svg",
 "assets/CAFFINE/44.png":"assets/optimized/r9-d43ea4c53d.svg",
 "assets/CAFFINE/55.png":"assets/optimized/r9-5a97c50fdd.svg",
 "assets/CHERRY/2.png":"assets/optimized/r9-e133857b68.svg",
 "assets/CHERRY/22.png":"assets/optimized/r9-089137b700.svg",
 "assets/CHERRY/3.png":"assets/optimized/r9-23b8d19c26.svg",
 "assets/CHERRY/33.png":"assets/optimized/r9-e6a2b23ab8.svg",
 "assets/CHERRY/4.png":"assets/optimized/r9-892cfac746.svg",
 "assets/CHERRY/44.png":"assets/optimized/r9-0bdd854028.svg",
 "assets/CHERRY/5.png":"assets/optimized/r9-ee63d79bdf.svg",
 "assets/CHERRY/55.png":"assets/optimized/r9-fd5ac40aee.svg",
 "assets/CHERRY/6.png":"assets/optimized/r9-faa02ba54a.svg",
 "assets/CHERRY/66.png":"assets/optimized/r9-8e29b1a8c3.svg",
 "assets/CHERRY/7.png":"assets/optimized/r9-891c28fa45.svg",
 "assets/CHERRY/77.png":"assets/optimized/r9-b264f540ea.svg",
 "assets/CIVIC/2.png":"assets/optimized/r9-7bd11b62a8.svg",
 "assets/CIVIC/22.png":"assets/optimized/r9-8a86cd9823.svg",
 "assets/CIVIC/3.png":"assets/optimized/r9-e801bb3b7c.svg",
 "assets/CIVIC/33.png":"assets/optimized/r9-e36f83437c.svg",
 "assets/CIVIC/4.png":"assets/optimized/r9-d93a95f862.svg",
 "assets/CIVIC/44.png":"assets/optimized/r9-0f16fc5e87.svg",
 "assets/CIVIC/5.png":"assets/optimized/r9-39bbeb391e.svg",
 "assets/CIVIC/55.png":"assets/optimized/r9-9063427d95.svg",
 "assets/CIVIC/6.png":"assets/optimized/r9-bef53a9d2a.svg",
 "assets/CIVIC/66.png":"assets/optimized/r9-11e28c7fe3.svg",
 "assets/CIVIC/7.png":"assets/optimized/r9-c498b1891d.svg",
 "assets/CIVIC/77.png":"assets/optimized/r9-49731d00a7.svg",
 "assets/Calm-A-Sutra/Screenshot%202026-11-13%20163153.png":"assets/optimized/r9-2c660561c3.svg",
 "assets/Calm-A-Sutra/Screenshot%202026-11-13%20163205.png":"assets/optimized/r9-e576347635.svg",
 "assets/Drunkk/2.png":"assets/optimized/r9-892873a30c.svg",
 "assets/Drunkk/22.png":"assets/optimized/r9-e7997faf28.svg",
 "assets/Drunkk/3.png":"assets/optimized/r9-a8d77fe5b9.svg",
 "assets/Drunkk/33.png":"assets/optimized/r9-abff8d1c8b.svg",
 "assets/Drunkk/4.png":"assets/optimized/r9-3a004ef641.svg",
 "assets/Drunkk/44.png":"assets/optimized/r9-54d5ef9e56.svg",
 "assets/HOODIE/3.png":"assets/optimized/r9-49cfc1f730.svg",
 "assets/HOODIE/33.png":"assets/optimized/r9-e87cc49ecf.svg",
 "assets/HOODIE/44.png":"assets/optimized/r9-c378988de1.svg",
 "assets/HOODIE/5.png":"assets/optimized/r9-7101196094.svg",
 "assets/HOODIE/55.png":"assets/optimized/r9-dd62e632b7.svg",
 "assets/Hoodie%20acid/Grey.jpg":"assets/optimized/r9-cccb826b72.svg",
 "assets/Hoodie%20acid/blue%20b.jpg":"assets/optimized/r9-aa8d13b918.svg",
 "assets/Hoodie%20acid/blue.jpg":"assets/optimized/r9-f4683c8246.svg",
 "assets/Hoodie%20acid/brown%20b.jpg":"assets/optimized/r9-818db17a36.svg",
 "assets/Hoodie%20acid/brown.jpg":"assets/optimized/r9-964b808272.svg",
 "assets/Inner%20Peace/1.png":"assets/optimized/r9-a166841a05.svg",
 "assets/Inner%20Peace/11.png":"assets/optimized/r9-cd15e2489d.svg",
 "assets/Inner%20Peace/2.png":"assets/optimized/r9-1ea0f934e3.svg",
 "assets/Inner%20Peace/22.png":"assets/optimized/r9-794435c096.svg",
 "assets/Inner%20Peace/3.png":"assets/optimized/r9-f067f564d5.svg",
 "assets/Inner%20Peace/33.png":"assets/optimized/r9-2457c270c5.svg",
 "assets/Inner%20Peace/4.png":"assets/optimized/r9-6640714825.svg",
 "assets/JAGANNATH_JACKET/1.png":"assets/optimized/r9-9dd11b0ec0.svg",
 "assets/KARMA/2.png":"assets/optimized/r9-871f08a243.svg",
 "assets/KARMA/3.png":"assets/optimized/r9-c21c13fa3e.svg",
 "assets/KARMA/4.png":"assets/optimized/r9-bdfcd65f96.svg",
 "assets/KARMA/5.png":"assets/optimized/r9-27dd6c7927.svg",
 "assets/KARMA/6.png":"assets/optimized/r9-db72c1b37d.svg",
 "assets/KARMA/7.png":"assets/optimized/r9-6f4bd31938.svg",
 "assets/KARMA/8.png":"assets/optimized/r9-f588b4be8f.svg",
 "assets/KRISHN/Back_2_c_1.jpg":"assets/optimized/r9-84e01ba7bb.svg",
 "assets/KRISHN/Back_2_c_10.jpg":"assets/optimized/r9-14c8d62d3f.svg",
 "assets/KRISHN/Back_2_c_25.jpg":"assets/optimized/r9-deb046725e.svg",
 "assets/KRISHN/Back_2_c_3.jpg":"assets/optimized/r9-520553417f.svg",
 "assets/KRISHN/Back_2_c_4.jpg":"assets/optimized/r9-9ee5501c4c.svg",
 "assets/KRISHN/Back_2_c_41.jpg":"assets/optimized/r9-1c5784c242.svg",
 "assets/KRISHN/Back_2_c_43.jpg":"assets/optimized/r9-2bae064a3e.svg",
 "assets/KRISHN/Back_2_c_45.jpg":"assets/optimized/r9-a9544e9598.svg",
 "assets/KRISHN/Back_2_c_49.jpg":"assets/optimized/r9-4166b2b052.svg",
 "assets/KRISHN/Back_2_c_52.jpg":"assets/optimized/r9-7219eedcbf.svg",
 "assets/KRISHN/Back_2_c_53.jpg":"assets/optimized/r9-0c98a57b57.svg",
 "assets/KRISHN/Back_2_c_54.jpg":"assets/optimized/r9-6b7b97d68f.svg",
 "assets/KRISHN/Back_2_c_8.jpg":"assets/optimized/r9-05774b4e1d.svg",
 "assets/KRISHN/Back_2_c_9.jpg":"assets/optimized/r9-a401ef41fb.svg",
 "assets/KRISHN/Front_1_c_1.jpg":"assets/optimized/r9-a877240a27.svg",
 "assets/KRISHN/Front_1_c_10.jpg":"assets/optimized/r9-a62a423198.svg",
 "assets/KRISHN/Front_1_c_4.jpg":"assets/optimized/r9-49628d5c9c.svg",
 "assets/KRISHN/Front_1_c_43.jpg":"assets/optimized/r9-80b1a79324.svg",
 "assets/KRISHN/Front_1_c_45.jpg":"assets/optimized/r9-48e9f9fd7e.svg",
 "assets/KRISHN/Front_1_c_49.jpg":"assets/optimized/r9-c143a6e264.svg",
 "assets/KRISHN/Front_1_c_52.jpg":"assets/optimized/r9-cfb820c722.svg",
 "assets/KRISHN/Front_1_c_53.jpg":"assets/optimized/r9-afc9d42888.svg",
 "assets/KRISHN/Front_1_c_54.jpg":"assets/optimized/r9-0d68183a82.svg",
 "assets/KRISHN/Front_1_c_8.jpg":"assets/optimized/r9-3f3f1cde75.svg",
 "assets/KRISHN/Front_1_c_9.jpg":"assets/optimized/r9-2b2874f97c.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162006.png":"assets/optimized/r9-e23dbf42a5.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162017.png":"assets/optimized/r9-ec540bbc1c.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162026.png":"assets/optimized/r9-e0158ee025.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162044.png":"assets/optimized/r9-c211ff3cc4.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162057.png":"assets/optimized/r9-8e1e7dd4a0.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162104.png":"assets/optimized/r9-cdc5682a12.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162112.png":"assets/optimized/r9-26e902e2a4.svg",
 "assets/LEGENCY%20EDITION/Screenshot%202026-11-12%20162307.png":"assets/optimized/r9-8ce19dda45.svg",
 "assets/LION%20ROAR/1.png":"assets/optimized/r9-893e81021a.svg",
 "assets/LION%20ROAR/11.png":"assets/optimized/r9-f45494d7db.svg",
 "assets/LION%20ROAR/2.png":"assets/optimized/r9-28051313b1.svg",
 "assets/LION%20ROAR/22.png":"assets/optimized/r9-c4a92d8e3c.svg",
 "assets/LION%20ROAR/3.png":"assets/optimized/r9-91284735fd.svg",
 "assets/LION%20ROAR/33.png":"assets/optimized/r9-f10e68993b.svg",
 "assets/MAIN_H/22.png":"assets/optimized/r9-f15a4bb9c0.svg",
 "assets/MAIN_H/33.png":"assets/optimized/r9-7c3e8d4b12.svg",
 "assets/MAIN_H/44.png":"assets/optimized/r9-99747d57dd.svg",
 "assets/MAIN_H/55.png":"assets/optimized/r9-22e3fc7f79.svg",
 "assets/MAIN_H/66.png":"assets/optimized/r9-63de51a85c.svg",
 "assets/MAIN_H/77.png":"assets/optimized/r9-266a9d9531.svg",
 "assets/MAKE_MONEY/11.png":"assets/optimized/r9-fd6f65d489.svg",
 "assets/MAKE_MONEY/2.png":"assets/optimized/r9-87c28370f7.svg",
 "assets/MAKE_MONEY/22.png":"assets/optimized/r9-4e00a8aada.svg",
 "assets/MAKE_MONEY/3.png":"assets/optimized/r9-f53e1f3793.svg",
 "assets/MAKE_MONEY/33.png":"assets/optimized/r9-b61c2b43bd.svg",
 "assets/MAKE_MONEY/4.png":"assets/optimized/r9-3a644f5618.svg",
 "assets/MAKE_MONEY/44.png":"assets/optimized/r9-3e3cf5dc18.svg",
 "assets/MAKE_MONEY/5.png":"assets/optimized/r9-feb5fb6a9a.svg",
 "assets/MAKE_MONEY/55.png":"assets/optimized/r9-e50420b5a4.svg",
 "assets/MAKE_MONEY/6.png":"assets/optimized/r9-19b60143ad.svg",
 "assets/MAKE_MONEY/66.png":"assets/optimized/r9-16322c310d.svg",
 "assets/MAKE_MONEY/7.png":"assets/optimized/r9-07585e7515.svg",
 "assets/MAKE_MONEY/77.png":"assets/optimized/r9-2ef8b8348c.svg",
 "assets/MILLIONER/2.png":"assets/optimized/r9-cff0ac73c2.svg",
 "assets/MILLIONER/22.png":"assets/optimized/r9-bc7890cb3f.svg",
 "assets/MILLIONER/3.png":"assets/optimized/r9-23bd810e99.svg",
 "assets/MILLIONER/33.png":"assets/optimized/r9-a9c5e60358.svg",
 "assets/MILLIONER/4.png":"assets/optimized/r9-12907c94f9.svg",
 "assets/MILLIONER/44.png":"assets/optimized/r9-bf13e9eb47.svg",
 "assets/MILLIONER/5.png":"assets/optimized/r9-e51f95ec24.svg",
 "assets/MILLIONER/55.png":"assets/optimized/r9-e3596ca79d.svg",
 "assets/MONEY_FOLLOWS/2.png":"assets/optimized/r9-e817589c66.svg",
 "assets/MONEY_FOLLOWS/3.png":"assets/optimized/r9-5a8b32b54e.svg",
 "assets/MONEY_FOLLOWS/4.png":"assets/optimized/r9-3ffc90d692.svg",
 "assets/MONEY_FOLLOWS/5.png":"assets/optimized/r9-32e63909bd.svg",
 "assets/MONEY_FOLLOWS/6.png":"assets/optimized/r9-e27de4527d.svg",
 "assets/MONEY_FOLLOWS/7.png":"assets/optimized/r9-f656ef898c.svg",
 "assets/Malboro/2.png":"assets/optimized/r9-703b788b0d.svg",
 "assets/Malboro/22.png":"assets/optimized/r9-14db26404c.svg",
 "assets/Malboro/3.png":"assets/optimized/r9-f0261b2ca7.svg",
 "assets/Malboro/33.png":"assets/optimized/r9-c81c4e2129.svg",
 "assets/Malboro/4.png":"assets/optimized/r9-f3471e6f4d.svg",
 "assets/Malboro/44.png":"assets/optimized/r9-861013fe0c.svg",
 "assets/Malboro/5.png":"assets/optimized/r9-176812351a.svg",
 "assets/Malboro/55.png":"assets/optimized/r9-a5c8a53f39.svg",
 "assets/OFFICE%20WEAR%20PLAIN/22.png":"assets/optimized/r9-5ae186b885.svg",
 "assets/PATTERN/22.png":"assets/optimized/r9-e87d30beb4.svg",
 "assets/PATTERN/33.png":"assets/optimized/r9-9c095988a3.svg",
 "assets/PATTERN/44.png":"assets/optimized/r9-37db87fc0d.svg",
 "assets/PATTERN/55.png":"assets/optimized/r9-7ab7651e61.svg",
 "assets/PORCHE%202/2.png":"assets/optimized/r9-44b85fb2be.svg",
 "assets/PORCHE%202/22.png":"assets/optimized/r9-f8d8c22f0e.svg",
 "assets/PORCHE%202/3.png":"assets/optimized/r9-7d88c4d6d2.svg",
 "assets/PORCHE%202/33.png":"assets/optimized/r9-cbb3119957.svg",
 "assets/PORCHE%202/4.png":"assets/optimized/r9-5ed5929d88.svg",
 "assets/PORCHE%202/44.png":"assets/optimized/r9-6b1a7f92a1.svg",
 "assets/PORCHE%202/5.png":"assets/optimized/r9-bbf51c5c8c.svg",
 "assets/PORCHE%202/55.png":"assets/optimized/r9-f3f3e08be0.svg",
 "assets/PORCHE%202/6.png":"assets/optimized/r9-dabf582f4e.svg",
 "assets/PORCHE%202/7.png":"assets/optimized/r9-02406b7063.svg",
 "assets/PORCHE%202/77.png":"assets/optimized/r9-27f450d234.svg",
 "assets/PORCHE/Screenshot%202026-11-26%20142300.png":"assets/optimized/r9-04e030770c.svg",
 "assets/PORCHE/Screenshot%202026-11-26%20142307.png":"assets/optimized/r9-776eb1dbee.svg",
 "assets/PORCHE/Screenshot%202026-11-26%20142324.png":"assets/optimized/r9-d3c6e600af.svg",
 "assets/Parth/Screenshot%202026-11-13%20162907.png":"assets/optimized/r9-16de464ccc.svg",
 "assets/Parth/Screenshot%202026-11-13%20162915.png":"assets/optimized/r9-038b6d1ba8.svg",
 "assets/Parth/Screenshot%202026-11-13%20162921.png":"assets/optimized/r9-159a092461.svg",
 "assets/Parth/Screenshot%202026-11-13%20162925.png":"assets/optimized/r9-dce6b21d62.svg",
 "assets/Parth/Screenshot%202026-11-13%20162929.png":"assets/optimized/r9-5752adae46.svg",
 "assets/Parth/Screenshot%202026-11-13%20162933.png":"assets/optimized/r9-7cd526d13d.svg",
 "assets/Parth/Screenshot%202026-11-13%20162944.png":"assets/optimized/r9-406e94632f.svg",
 "assets/Parth/Screenshot%202026-11-13%20162948.png":"assets/optimized/r9-f46ccc4605.svg",
 "assets/Parth/Screenshot%202026-11-13%20162952.png":"assets/optimized/r9-71a7127393.svg",
 "assets/Parth/Screenshot%202026-11-13%20162956.png":"assets/optimized/r9-d5310b96e0.svg",
 "assets/Parth/Screenshot%202026-11-13%20163000.png":"assets/optimized/r9-6d9e565937.svg",
 "assets/Parth/Screenshot%202026-11-13%20163004.png":"assets/optimized/r9-25067e38fa.svg",
 "assets/Punisher%20Jacket/Back_3_c_10.jpg":"assets/optimized/r9-aa85d1275c.svg",
 "assets/Punisher%20Jacket/Back_3_c_25.jpg":"assets/optimized/r9-cdf394a1eb.svg",
 "assets/Punisher%20Jacket/Back_3_c_3.jpg":"assets/optimized/r9-cd33180c49.svg",
 "assets/Punisher%20Jacket/Back_3_c_8.jpg":"assets/optimized/r9-8667dabb42.svg",
 "assets/Punisher%20Jacket/Left_Pocket_1_c_10.jpg":"assets/optimized/r9-4f39f2b134.svg",
 "assets/Punisher%20Jacket/Left_Pocket_1_c_2.jpg":"assets/optimized/r9-72099142a4.svg",
 "assets/Punisher%20Jacket/Left_Pocket_1_c_25.jpg":"assets/optimized/r9-744ee856e8.svg",
 "assets/Punisher%20Jacket/Left_Pocket_1_c_3.jpg":"assets/optimized/r9-b879518b72.svg",
 "assets/Punisher%20Jacket/Left_Pocket_1_c_8.jpg":"assets/optimized/r9-e06f9192c3.svg",
 "assets/SEXY/11.png":"assets/optimized/r9-974433bea9.svg",
 "assets/SEXY/2.png":"assets/optimized/r9-9311e75b04.svg",
 "assets/SEXY/22.png":"assets/optimized/r9-70e2bd3414.svg",
 "assets/SEXY/3.png":"assets/optimized/r9-6c0b033ebc.svg",
 "assets/SEXY/33.png":"assets/optimized/r9-7e320a2360.svg",
 "assets/SEXY/4.png":"assets/optimized/r9-95407a54c7.svg",
 "assets/SEXY/44.png":"assets/optimized/r9-ee92ddaa02.svg",
 "assets/SEXY/5.png":"assets/optimized/r9-b51a43bed7.svg",
 "assets/SEXY/55.png":"assets/optimized/r9-51eba5cb6c.svg",
 "assets/SEXY/6.png":"assets/optimized/r9-c3f27d73bf.svg",
 "assets/SEXY/66.png":"assets/optimized/r9-00945e960b.svg",
 "assets/SUPRAAA/10.png":"assets/optimized/r9-680f1b3718.svg",
 "assets/SUPRAAA/1010.png":"assets/optimized/r9-f2d5dab4ba.svg",
 "assets/SUPRAAA/2.png":"assets/optimized/r9-2685568dc9.svg",
 "assets/SUPRAAA/22.png":"assets/optimized/r9-227435987d.svg",
 "assets/SUPRAAA/3.png":"assets/optimized/r9-e8e2a9c200.svg",
 "assets/SUPRAAA/33.png":"assets/optimized/r9-35f7d1e7a9.svg",
 "assets/SUPRAAA/4.png":"assets/optimized/r9-906fde98b3.svg",
 "assets/SUPRAAA/44.png":"assets/optimized/r9-2d7cabd30c.svg",
 "assets/SUPRAAA/5.png":"assets/optimized/r9-0e43df3ef1.svg",
 "assets/SUPRAAA/55.png":"assets/optimized/r9-956c4816ff.svg",
 "assets/SUPRAAA/6.png":"assets/optimized/r9-338de2e4dc.svg",
 "assets/SUPRAAA/66.png":"assets/optimized/r9-34aafeb869.svg",
 "assets/SUPRAAA/7.png":"assets/optimized/r9-7b0eebe31e.svg",
 "assets/SUPRAAA/77.png":"assets/optimized/r9-5f695f5f67.svg",
 "assets/SUPRAAA/8.png":"assets/optimized/r9-7605a6761a.svg",
 "assets/SUPRAAA/9.png":"assets/optimized/r9-5263eac994.svg",
 "assets/SUPRAAA/99.png":"assets/optimized/r9-5d2dd7f667.svg",
 "assets/Shivaay/2.png":"assets/optimized/r9-ba256d68f9.svg",
 "assets/Shivaay/22.png":"assets/optimized/r9-db4ef2cf83.svg",
 "assets/Shivaay/3.png":"assets/optimized/r9-2630ae4415.svg",
 "assets/Shivaay/33.png":"assets/optimized/r9-79591c0c88.svg",
 "assets/Shivaay/4.png":"assets/optimized/r9-7206eadfef.svg",
 "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162619.png":"assets/optimized/r9-38bdc2efb3.svg",
 "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162627.png":"assets/optimized/r9-aad9edb7b0.svg",
 "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162631.png":"assets/optimized/r9-d753c0e98b.svg",
 "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162652.png":"assets/optimized/r9-6eaecf2c17.svg",
 "assets/Spiritual-Gangster/Screenshot%202026-11-13%20162711.png":"assets/optimized/r9-c740daac24.svg",
 "assets/Trive%20Lowerwear/white%201.png":"assets/optimized/r9-1e9b0de138.svg",
 "assets/Trive%20Lowerwear/white%202.png":"assets/optimized/r9-1bb347ed52.svg",
 "assets/VODKA/2.png":"assets/optimized/r9-68b3aed8cb.svg",
 "assets/VODKA/3.png":"assets/optimized/r9-581177a126.svg",
 "assets/VODKA/4.png":"assets/optimized/r9-03b330b71d.svg",
 "assets/VODKA/5.png":"assets/optimized/r9-ea03d9258d.svg",
 "assets/VODKA/6.png":"assets/optimized/r9-3e94365599.svg",
 "assets/VODKA/7.png":"assets/optimized/r9-e27b5c79bd.svg",
 "assets/VODKA/8.png":"assets/optimized/r9-a1dfd4597c.svg",
 "assets/Votkaa/1.png":"assets/optimized/r9-144040d587.svg",
 "assets/Votkaa/2.png":"assets/optimized/r9-2c94cdaad2.svg",
 "assets/Votkaa/22.png":"assets/optimized/r9-ef39386985.svg",
 "assets/WABI_SABI/2.png":"assets/optimized/r9-aefdf83a91.svg",
 "assets/WABI_SABI/22.png":"assets/optimized/r9-b14b7865e5.svg",
 "assets/WABI_SABI/3.png":"assets/optimized/r9-9ba601a40f.svg",
 "assets/WABI_SABI/33.png":"assets/optimized/r9-96fe716eca.svg",
 "assets/WHO_CARES/1.png":"assets/optimized/r9-e20688eaf0.svg",
 "assets/WHO_CARES/11.png":"assets/optimized/r9-d2e0e628ed.svg",
 "assets/WHO_CARES/2.png":"assets/optimized/r9-7c3e9b5495.svg",
 "assets/WHO_CARES/22.png":"assets/optimized/r9-138297ad7e.svg",
 "assets/WHO_CARES/3.png":"assets/optimized/r9-c626f83b1f.svg",
 "assets/WHO_CARES/33.png":"assets/optimized/r9-6eeaaa7db2.svg",
 "assets/WHO_CARES/4.png":"assets/optimized/r9-b8ffe0c456.svg",
 "assets/WHO_CARES/44.png":"assets/optimized/r9-a4f5486fdb.svg",
 "assets/WHO_CARES/5.png":"assets/optimized/r9-bdd6a45525.svg",
 "assets/WHO_CARES/55.png":"assets/optimized/r9-052df338b5.svg",
 "assets/goku/1.png":"assets/optimized/r9-6e9d2639eb.svg",
 "assets/goku/2.png":"assets/optimized/r9-7cd241bf5e.svg",
 "assets/mohmaya/Screenshot%202026-11-13%20163104.png":"assets/optimized/r9-abc47d3712.svg",
 "assets/mohmaya/Screenshot%202026-11-13%20163107.png":"assets/optimized/r9-a68f8685a0.svg",
 "assets/mohmaya/Screenshot%202026-11-13%20163115.png":"assets/optimized/r9-3c430d248d.svg",
 "assets/mohmaya/Screenshot%202026-11-13%20163128.png":"assets/optimized/r9-3b869ac2f7.svg",
 "assets/mohmaya/Screenshot%202026-11-13%20163134.png":"assets/optimized/r9-4df934ca40.svg",
 "assets/spotify/10.png":"assets/optimized/r9-99ef83f78c.svg",
 "assets/spotify/11.png":"assets/optimized/r9-173701aec6.svg",
 "assets/spotify/12.png":"assets/optimized/r9-8dfd9f2cdb.svg",
 "assets/spotify/4.png":"assets/optimized/r9-c912d99e30.svg",
 "assets/spotify/5.png":"assets/optimized/r9-38df2bf479.svg",
 "assets/spotify/6.png":"assets/optimized/r9-7b55b5a3a7.svg",
 "assets/spotify/7.png":"assets/optimized/r9-e29fb0960c.svg",
 "assets/spotify/8.png":"assets/optimized/r9-6429b3ec2b.svg",
 "assets/spotify/9.png":"assets/optimized/r9-0e7bdc8479.svg"
};
function nwImg(src){return NW_OPTIMIZED_IMAGES[src]||src||"";}
function nwEsc(s){return String(s||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function reconcileBag(){
 if(typeof PRODUCTS==="undefined")return;
 const out=[];
 for(const raw of nwBag){
  if(!raw||typeof raw!=="object")continue;
  const qty=Math.max(1,Math.min(10,parseInt(raw.quantity,10)||1));
  if(raw.sku==="TRV-CUSTOM-01"){
   const hoodie=String(raw.name||"").toLowerCase().includes("hoodie");
   const price=hoodie?1599:1299;
   const size=["S","M","L","XL"].includes(raw.size)?raw.size:"L";
   out.push({id:String(raw.id||("cust-"+Date.now())),sku:"TRV-CUSTOM-01",name:String(raw.name||(hoodie?"Heavyweight Custom Hoodie":"Oversized Custom Graphic Tee")).slice(0,90),price,color:"Bespoke UPI Only",size,image:"assets/Main/banner.svg",quantity:qty});
   continue;
  }
  const prod=PRODUCTS.find(x=>x.id===raw.id);
  if(!prod||(prod.tag||"").toLowerCase().includes("coming soon"))continue;
  const col=(prod.colors||[]).find(c=>c.name===raw.color)||(prod.colors||[])[0]||{name:"Standard",images:[""]};
  const sizes=Array.isArray(prod.sizes)&&prod.sizes.length?prod.sizes:["S","M","L","XL","XXL"];
  const size=sizes.includes(raw.size)?raw.size:(sizes.includes("L")?"L":sizes[0]);
  const found=out.find(i=>i.id===prod.id&&i.color===col.name&&i.size===size);
  if(found)found.quantity=Math.min(10,found.quantity+qty);
  else out.push({id:prod.id,sku:prod.sku,name:prod.name,price:Number(prod.price),color:col.name,size,image:nwImg((col.images||[])[0]||""),quantity:qty});
 }
 nwBag=out;
}

function mountShell() {
  document.getElementById("root-ticker").innerHTML = `<div class="nw-ticker" data-i18n="ticker">DROP 01 LIVE // BORN TO RULE • FIRST50 = ₹300 OFF ON ₹2,500+ • UPI ₹0 FEE • COD +₹149</div>`;
  document.getElementById("root-header").innerHTML = `<div class="nw-header"><nav class="nw-nav"><a href="index.html" class="nw-brand">TRIVÉ</a><div class="nw-links" id="nw-links"><a href="#root-drop01" data-i18n="navDrop01">Drop 01</a><a href="#root-heroes" data-i18n="navHeroes">Hero Pieces</a><a href="#root-hoodies" data-i18n="navHoodies">Hoodies</a><a href="#root-zip-hoodies" data-i18n="navZip">Zip Hoodies</a><a href="#root-jackets" data-i18n="navJackets">Jackets</a><a href="#root-tees" data-i18n="navTees">Tees &amp; Sweatshirts</a><a href="#root-lowerwear" data-i18n="navLower">Lowerwear</a><a href="#root-custom" data-i18n="navCustom">Custom Atelier</a><a href="#root-drop02" data-i18n="navDrop02">Drop 02</a><a href="#root-coming-soon" data-i18n="navComingSoon">Coming Soon</a><a href="#root-reviews" data-i18n="navReviews">Reviews</a><a href="#root-story" data-i18n="navStory">Our Story</a><a href="#root-faq">FAQ</a><a href="#root-wardrobe" data-i18n="navWardrobe">Wardrobe</a></div><div class="nw-actions"><button type="button" class="nw-btn ghost nw-burger" aria-label="Menu" aria-expanded="false" aria-controls="nw-links" onclick="const l=document.querySelector('.nw-links');this.setAttribute('aria-expanded',String(l.classList.toggle('open')))">☰</button><button type="button" class="nw-btn ghost" id="nw-lang-btn" onclick="toggleLang()">हिंदी / EN</button><button type="button" class="nw-btn ghost" onclick="openWishlist()">🤍 <span id="nw-wish-count">0</span></button><button type="button" class="nw-btn ghost" onclick="openTrackModal()" data-i18n="track">Track AWB</button><button type="button" class="nw-btn" onclick="openBag()"><span data-i18n="bag">Bag</span> (<span id="nw-bag-count">0</span>)</button></div></nav></div>`;
  document.getElementById("root-banner").innerHTML = `<div class="nw-banner"><div class="nw-banner-box" style="position:relative;background:#100E0C;"><video id="nw-banner-video" muted loop playsinline preload="none" poster="assets/Main/banner.svg" style="width:100%;display:block;aspect-ratio:16/9;max-height:520px;object-fit:cover;" aria-label="TRIVÉ card — name on the front, baoli artwork on the back"></video><div class="nw-banner-bar"><span style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-soft);font-weight:700;" data-i18n="bannerBar">DROP 01 // ARCHIVAL HEAVYWEAR</span></div></div><div class="nw-trust"><span data-i18n="trustCod">✓ COD Available</span><span data-i18n="trustExchange">✓ 7-Day Size Exchange</span><span data-i18n="trustDelivery">✓ Pan-India Delivery 5–7 Business Days After Dispatch</span><span data-i18n="trustUpi">✓ UPI Prepaid ₹0 Fee</span><a href="#root-reviews" style="color:var(--gold-soft);font-weight:800;text-decoration:none;" data-i18n="trustPhotos">✓ Real Customer Photos</a><a href="https://instagram.com/the_trivestore" target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-weight:800;text-decoration:none;" data-i18n="dmOrder">📩 DM 'TRIVE' to order</a></div><div class="nw-order-steps" aria-label="How ordering works"><span><strong>1</strong> <span data-i18n="step1">Place your order</span></span><span>→</span><span><strong>2</strong> <span data-i18n="step2">We confirm on WhatsApp</span></span><span>→</span><span><strong>3</strong> <span data-i18n="step3">Dispatch in 24–48 business hours</span></span><span>→</span><span><strong>4</strong> <span data-i18n="step4">Delivery 5–7 business days after dispatch</span></span><span>→</span><span><strong>5</strong> <span data-i18n="step5">Pay by COD or UPI</span></span></div><p class="nw-pay-honesty" data-i18n="payHonesty">Honest payment note: UPI prepaid is confirmed with your 12-digit UTR, and every order is confirmed with you on WhatsApp before dispatch. A PayU payment-link option is also available on the payment page — please confirm your order total on WhatsApp before using it. Prefer zero risk? Choose Cash on Delivery and pay when your order arrives.</p></div>`;
  document.getElementById("root-lookbook").innerHTML = `<div class="nw-sec" style="margin-bottom:0;"><div class="nw-sec-head"><div><span class="nw-eyebrow" data-i18n="lookEyebrow">On the Street</span><h2 data-i18n="hLookbook">THE LOOKBOOK</h2></div><span class="nw-sec-sub" data-i18n="lookSub">Drop 01 looks, fits and artwork details.</span></div></div><div class="nw-lookbook" style="margin-top:0;"><div class="nw-marquee" id="nw-lookbook-track"></div></div>`;
  document.getElementById("root-slogan").innerHTML = `<div class="nw-creed"><span class="nw-seal">त्रि वे • ARCHIVE 01</span><h1>BORN TO RULE</h1><p>Heavyweight silhouettes rooted in Indian heritage, sovereign self-expression, and fearless street culture. Designed back-artwork first so your presence speaks before you turn around.</p><div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;"><a href="#root-hoodies" class="nw-btn">Shop Heavy Hoodies</a><a href="#root-tees" class="nw-btn ghost">Shop Tees &amp; Sweatshirts</a></div></div><div class="nw-searchbar"><input type="search" id="nw-search" placeholder="Search products… e.g. Karan Arjun, Wabi Sabi" data-i18n-ph="searchPh" oninput="setSearch(this.value)" aria-label="Search products" /><div class="nw-chips"><button type="button" class="nw-chip active" data-filter="all" data-i18n="chipAll" aria-pressed="true" onclick="setFilter('all',this)">All</button><button type="button" class="nw-chip" data-filter="hoodie" data-i18n="chipHoodie" aria-pressed="false" onclick="setFilter('hoodie',this)">Hoodies</button><button type="button" class="nw-chip" data-filter="zip" data-i18n="chipZip" aria-pressed="false" onclick="setFilter('zip',this)">Zip</button><button type="button" class="nw-chip" data-filter="jacket" data-i18n="chipJacket" aria-pressed="false" onclick="setFilter('jacket',this)">Jackets</button><button type="button" class="nw-chip" data-filter="tee" data-i18n="chipTee" aria-pressed="false" onclick="setFilter('tee',this)">Tees</button><button type="button" class="nw-chip" data-filter="lower" data-i18n="chipLower" aria-pressed="false" onclick="setFilter('lower',this)">Lowerwear</button></div><div class="nw-popular" aria-label="Popular searches"><span data-i18n="popular">Popular:</span><button type="button" onclick="quickSearch('hoodie')">Hoodies</button><button type="button" onclick="quickSearch('zip')">Zip hoodies</button><button type="button" onclick="quickSearch('jacket')">Jackets</button><button type="button" onclick="quickSearch('tee')">Tees</button><button type="button" onclick="quickSearch('jogger')">Joggers</button><button type="button" onclick="quickSearch('Karan Arjun')">Karan Arjun</button></div><p id="nw-search-count" aria-live="polite" style="text-align:center;color:var(--ink-muted);font-size:13px;margin-top:10px;"></p><p id="nw-no-results" style="display:none;text-align:center;color:var(--ink-muted);font-size:14px;margin-top:12px;">Nothing matched that search. Try &ldquo;hoodie&rdquo;, &ldquo;zip&rdquo;, &ldquo;jacket&rdquo; or &ldquo;tee&rdquo; — or <a href="https://wa.me/919202142350?text=Hi%20TRIV%C3%89!%20I%20am%20looking%20for%20a%20product." target="_blank" rel="noopener noreferrer" style="color:var(--gold);font-weight:700;">ask us on WhatsApp</a> and we will find it for you. Looking for shirts or upcoming pieces? <a href="#root-coming-soon" style="color:var(--gold);font-weight:700;">Preview Drop 03</a>.</p></div>`;
  document.getElementById("root-hoodies").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">HEAVYWEIGHT FRENCH TERRY • GSM STATED WHERE AVAILABLE</span><h2 data-i18n="hHoodies">HEAVYWEIGHT HOODIES</h2></div><span style="font-size:13px;color:var(--ink-muted);">Tap or hover a card for front view</span></div><div class="nw-grid" id="nw-hoodie-grid"></div><div class="nw-showall-wrap"><button type="button" class="nw-btn ghost" id="nw-showall-hoodie" onclick="toggleShowAll('nw-hoodie-grid',this)">Show all hoodies</button></div></div>`;

  if (document.getElementById("root-zip-hoodies")) {
    document.getElementById("root-zip-hoodies").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">FULL-ZIP ARCHIVAL FLEECE</span><h2 data-i18n="hZip">ZIPPED-UP HOODIES</h2></div><span style="font-size:13px;color:var(--ink-muted);">Tap or hover a card for front view</span></div><div class="nw-grid" id="nw-zip-grid"></div></div>`;
  }

  if (document.getElementById("root-jackets")) {
    document.getElementById("root-jackets").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;">STRUCTURED OUTERWEAR</span><h2 data-i18n="hJackets">JACKETS</h2></div><span style="font-size:13px;color:var(--ink-muted);">Heavyweight Varsity &amp; Street Outerwear</span></div><div class="nw-grid" id="nw-jacket-grid"></div></div>`;
  }

  document.getElementById("root-tees").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">TEES &amp; ARCHIVAL SWEATSHIRTS • GSM STATED WHERE AVAILABLE</span><h2 data-i18n="hTees">T-SHIRTS &amp; SWEATSHIRTS</h2></div><span style="font-size:13px;color:var(--ink-muted);">Drop 01 &amp; Crewneck Collection</span></div><div class="nw-grid" id="nw-tee-grid"></div><div class="nw-showall-wrap"><button type="button" class="nw-btn ghost" id="nw-showall-tee" onclick="toggleShowAll('nw-tee-grid',this)">Show all tees &amp; sweatshirts</button></div></div>`;

  if (document.getElementById("root-shirts")) {
    document.getElementById("root-shirts").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">ARCHIVAL SHIRTS &amp; OVERSHIRTS</span><h2 data-i18n="hShirts">SHIRTS</h2></div><span class="nw-sec-sub">Arriving with Drop 03.</span></div><div style="border:1px dashed var(--gold);border-radius:16px;padding:26px;text-align:center;background:var(--bg-card);"><p style="color:var(--ink-muted);font-size:14px;margin:0 0 14px;">Our shirts and overshirts are part of Drop 03 and are not on sale yet. Preview them and join the notify list.</p><a href="#root-coming-soon" class="nw-btn">Preview Drop 03 Shirts</a></div><div class="nw-grid" id="nw-shirt-grid" style="display:none;"></div></div>`;
  }

  document.getElementById("root-lowerwear").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;">HEAVY TERRY &amp; JOGGERS</span><h2 data-i18n="hLower">LOWERWEAR</h2></div><span style="font-size:13px;color:var(--ink-muted);">Wide-Leg Sweatpants &amp; Cuffed Joggers</span></div><div class="nw-grid" id="nw-lower-grid"></div></div>`;

  document.getElementById("root-custom").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;" data-i18n="customEyebrow">1-OF-1 BESPOKE • UPI PREPAID ONLY</span><h2 data-i18n="hCustom">TRIVÉ CUSTOM ATELIER</h2></div><span class="nw-sec-sub" data-i18n="customSub">Your words, printed on heavyweight fabric.</span></div><div class="nw-split"><div style="display:flex;flex-direction:column;gap:12px;"><label for="cust-garment" style="font-size:13px;font-weight:700;" data-i18n="custGarment">Garment</label><select id="cust-garment" onchange="updateCustomPreview()" style="padding:10px;border-radius:10px;border:1px solid var(--border);"><option value="Heavyweight Custom Hoodie|1599" data-i18n="custHoodieOpt">Heavyweight Custom Hoodie — ₹1,599</option><option value="Oversized Custom Graphic Tee|1299" data-i18n="custTeeOpt">Oversized Custom Tee — ₹1,299</option></select><label for="cust-text" style="font-size:13px;font-weight:700;" data-i18n="custText">Your text (up to 26 characters)</label><input type="text" id="cust-text" autocomplete="off" maxlength="26" value="BORN TO RULE // 01" oninput="updateCustomPreview()" style="padding:10px;border-radius:10px;border:1px solid var(--border);" /><div style="display:flex;gap:10px;"><label for="cust-ink" style="font-size:13px;font-weight:700;" data-i18n="custInk">Ink colour</label><select id="cust-ink" onchange="updateCustomPreview()" style="flex:1;padding:10px;border-radius:10px;border:1px solid var(--border);"><option value="#D4AF37" data-i18n="inkGold">Antique Gold</option><option value="#171310" data-i18n="inkCharcoal">Charcoal Black</option><option value="#F6F2EA" data-i18n="inkIvory">Bone Ivory</option></select><label for="cust-size" style="font-size:13px;font-weight:700;" data-i18n="custSize">Size</label><select id="cust-size" style="width:110px;padding:10px;border-radius:10px;border:1px solid var(--border);"><option>S</option><option>M</option><option selected>L</option><option>XL</option></select></div><button type="button" class="nw-add" onclick="addCustomToBag()" data-i18n="addCustom">+ Add Custom Piece (UPI Prepaid)</button></div><div style="background:var(--bg-dark);border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#F6F2EA;"><div id="cust-preview-txt" style="font-family:'Cinzel',serif;font-size:20px;font-weight:800;color:#D4AF37;">BORN TO RULE // 01</div><div id="cust-price-lbl" style="margin-top:12px;font-weight:700;">₹1,599 (UPI Prepaid Only)</div></div></div></div>`;
  if (document.getElementById("root-drop01")) {
    document.getElementById("root-drop01").innerHTML = `<div class="nw-sec" style="margin-bottom:0;"><div class="nw-drop-divider"><span class="nw-eyebrow" data-i18n="drop01Eyebrow">Drop 01 • Live Now</span><h2 data-i18n="hDrop01">THE FIRST ARCHIVE</h2><p data-i18n="drop01Sub">Our launched collection — heavyweight hoodies, zip-ups, jackets, tees and lowerwear, designed back-artwork first. Everything below is live and ready to order.</p><p class="nw-image-note">Catalogue photos are studio previews. Colour and print placement can vary slightly on the delivered piece — real customer delivery photos are shown in Customer Love below.</p></div></div>`;
  }
  if (document.getElementById("root-drop02")) {
    document.getElementById("root-drop02").innerHTML = `<div class="nw-sec"><div class="nw-drop02">
      <div class="nw-sec-head"><div><span class="nw-eyebrow" data-i18n="drop02Eyebrow">Drop 02 • The Interactive Edit</span><h2 data-i18n="hDrop02">DROP 02</h2></div><span class="nw-sec-sub" data-i18n="drop02Sub">The same live Drop 01 pieces, presented interactively — not a separate launch. Switch categories, flip every piece front to back, and build your look. Drop 03 below is the upcoming collection.</span></div>
      <div class="nw-d2-controls">
        <div class="nw-d2-tabs" role="tablist">
          <button type="button" class="nw-d2-tab active" role="tab" aria-selected="true" data-d2tab="hoodie" onclick="setDrop02Tab('hoodie',this)">Hoodies</button>
          <button type="button" class="nw-d2-tab" role="tab" aria-selected="false" data-d2tab="zip-hoodie" onclick="setDrop02Tab('zip-hoodie',this)">Zip</button>
          <button type="button" class="nw-d2-tab" role="tab" aria-selected="false" data-d2tab="jacket" onclick="setDrop02Tab('jacket',this)">Jackets</button>
          <button type="button" class="nw-d2-tab" role="tab" aria-selected="false" data-d2tab="t-shirt" onclick="setDrop02Tab('t-shirt',this)">Tees</button>
          <button type="button" class="nw-d2-tab" role="tab" aria-selected="false" data-d2tab="looks" onclick="setDrop02Tab('looks',this)">Complete Looks</button>
        </div>
        <button type="button" class="nw-btn" id="nw-d2-flip" onclick="toggleDrop02Flip()">View: Back Artwork 🔄</button>
      </div>
      <div class="nw-d2-grid" id="nw-d2-grid"></div>
      <div class="nw-d2-builder">
        <h3>Build Your Look</h3>
        <p>Pick a top and a bottom. We will total it up and check your saving: ₹300 off on orders of ₹2,500 or more with code FIRST50.</p>
        <div class="nw-d2-builder-row">
          <label for="nw-d2-top" style="font-size:13px;font-weight:700;">Top</label><select id="nw-d2-top" onchange="updateDrop02Builder()" aria-label="Choose a top"></select>
          <span class="nw-look-plus">+</span>
          <label for="nw-d2-bottom" style="font-size:13px;font-weight:700;">Bottom</label><select id="nw-d2-bottom" onchange="updateDrop02Builder()" aria-label="Choose a bottom"></select>
        </div>
        <div class="nw-d2-builder-total" id="nw-d2-total"></div>
        <button type="button" class="nw-add" onclick="addDrop02Look()">🛍 Add Both to Bag</button>
      </div>
    </div></div>`;
  }
  if (document.getElementById("root-coming-soon")) {
    document.getElementById("root-coming-soon").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span class="nw-eyebrow" data-i18n="comingSoonEyebrow">The Next Archive</span><h2 data-i18n="hComingSoon">COMING SOON</h2></div><span class="nw-sec-sub" data-i18n="comingSoonSub">Drop 03 is in the works. Preview what is arriving next.</span></div><div style="text-align:center;margin:6px 0 4px;"><button type="button" class="nw-btn" id="nw-coming-btn" aria-expanded="false" aria-controls="nw-coming-wrap" onclick="toggleComingSoon()">See What's Coming</button></div><div id="nw-coming-wrap" class="nw-coming-wrap" hidden><div class="nw-grid" id="nw-coming-grid" style="margin-top:26px;"></div></div></div>`;
  }
  const reviewPhotos = [
    ["assets/reviews/review-panda-hoodie.svg", "Delivered — acid-wash hoodie with back artwork"],
    ["assets/reviews/review-custom-back-print.svg", "Delivered — custom back-print hoodie"],
    ["assets/reviews/review-black-hoodie-front.svg", "Delivered — black hoodie, front print detail"],
    ["assets/reviews/review-zip-hoodie-worn.svg", "Worn by a customer — zip hoodie fit"]
  ];
  const reviewWa = "https://wa.me/919202142350?text=" + encodeURIComponent("Hi TRIVÉ! I want to share my review.\nProduct: ___\nRating: ___/5\nMy review: ___\n(I will attach my photo)");
  document.getElementById("root-reviews").innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span class="nw-eyebrow" data-i18n="reviewsEyebrow">Community</span><h2 data-i18n="hReviews">CUSTOMER LOVE ❤️</h2></div><span class="nw-sec-sub" data-i18n="reviewsSub">Real deliveries, real customers — faces hidden for privacy.</span></div>
  <div class="nw-review-gallery">${reviewPhotos.map(([src,cap])=>`<figure class="nw-review-photo"><img src="${src}" alt="${cap}" loading="lazy" decoding="async" /><figcaption>${cap}</figcaption></figure>`).join("")}</div>
  <div class="nw-review-cta"><div><strong data-i18n="addReviewTitle">Wore it? Loved it? Add your review.</strong><p data-i18n="addReviewNote">Send your photo and a few honest words. Photo reviews may be featured here — with your face hidden if you wish.</p></div><div class="nw-review-actions"><a class="nw-btn nw-review-wa" href="${reviewWa}" target="_blank" rel="noopener noreferrer" data-i18n="addReviewBtn">Add Your Review on WhatsApp</a><a class="nw-btn ghost" href="mailto:support.trive@gmail.com?subject=My%20TRIV%C3%89%20Review" data-i18n="addReviewEmail">Review by Email</a></div></div>
  <p class="nw-review-honesty">We show delivery photos here instead of written testimonials we cannot verify on this page. New photo reviews are added only with the customer&rsquo;s permission.</p></div>`;
  renderFaq();
  document.getElementById("root-story").innerHTML = `<div class="nw-sec">
    <div style="text-align:center;max-width:820px;margin:0 auto 36px;">
      <span style="font-size:11px;font-weight:700;letter-spacing:.16em;color:var(--gold);text-transform:uppercase;" data-i18n="storyEyebrow">Our Story</span>
      <h2 style="font-family:'Cinzel',serif;font-size:clamp(28px,4.5vw,44px);margin:10px 0 14px;" data-i18n="storyTitle">Born to Rule</h2>
      <p style="color:var(--ink-muted);font-size:16px;line-height:1.8;" data-i18n="storyIntro">Every kingdom begins with a single step. Ours began in Bhopal, with a simple belief — the clothes you wear should carry your story before you say a word. That is why every TRIVÉ piece is designed back-first: the artwork speaks when you walk away, and the world remembers you long after you have passed.</p>
    </div>
    <div style="border-radius:20px;overflow:hidden;border:1px solid rgba(227,185,62,.45);box-shadow:0 22px 48px rgba(23,19,16,.16);margin-bottom:36px;"><img src="assets/Main/baoli-backdrop.svg" alt="Heritage stepwell artwork — the soul of TRIVÉ" loading="lazy" style="width:100%;display:block;"  decoding="async" /></div>
    <div class="nw-split" style="margin-bottom:30px;">
      <div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;" data-i18n="storyHeritageEyebrow">The Heritage</span>
        <h3 style="font-family:'Cinzel',serif;margin:8px 0 10px;" data-i18n="storyHeritageTitle">Roots Carved in Stone</h3>
        <p style="color:var(--ink-muted);font-size:14px;line-height:1.8;" data-i18n="storyHeritageBody">Our artwork draws from India's stepwells, arches and temple stone — places built by hand, meant to last for centuries. We carry that patience into streetwear. A TRIVÉ hoodie is not fast fashion; it is a small piece of heritage you can wear every day.</p></div>
      <div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--vermilion);text-transform:uppercase;" data-i18n="storyCraftEyebrow">The Craft</span>
        <h3 style="font-family:'Cinzel',serif;margin:8px 0 10px;" data-i18n="storyCraftTitle">Heavyweight, Honestly Made</h3>
        <p style="color:var(--ink-muted);font-size:14px;line-height:1.8;" data-i18n="storyCraftBody">Heavyweight French Terry on our core hoodies, with the GSM stated on each product card where available. Boxy, oversized silhouettes. Focused drops instead of endless stock. We price honestly, dispatch in 24–48 business hours, and stand behind every order with cash on delivery and a 7-day size exchange — because trust is the real luxury.</p><div class="nw-fabric-proof"><img src="assets/reviews/review-panda-hoodie.svg" alt="Delivered TRIVÉ hoodie showing back artwork" loading="lazy"  decoding="async" /><img src="assets/reviews/review-black-hoodie-front.svg" alt="Delivered TRIVÉ black hoodie" loading="lazy"  decoding="async" /><img src="assets/reviews/review-zip-hoodie-worn.svg" alt="Customer wearing a delivered TRIVÉ zip hoodie, face hidden" loading="lazy"  decoding="async" /></div><p class="nw-fabric-proof-note">Real delivered pieces, not studio mockups. <a href="#root-reviews">See all customer photos</a>.</p></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;margin-bottom:34px;">
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:20px;"><strong style="font-family:'Cinzel',serif;" data-i18n="storyCh1Title">01 • The Dream</strong><p style="color:var(--ink-muted);font-size:13px;line-height:1.7;margin-top:8px;" data-i18n="storyCh1Body">A small idea from Bhopal: Indian heritage deserves a place on the streets of the world.</p></div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:20px;"><strong style="font-family:'Cinzel',serif;" data-i18n="storyCh2Title">02 • Drop 01</strong><p style="color:var(--ink-muted);font-size:13px;line-height:1.7;margin-top:8px;" data-i18n="storyCh2Body">On 1 December, our first archive went live — heavyweight hoodies, zip-ups, jackets and tees, each one back-artwork first.</p></div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:20px;"><strong style="font-family:'Cinzel',serif;" data-i18n="storyCh3Title">03 • The Family</strong><p style="color:var(--ink-muted);font-size:13px;line-height:1.7;margin-top:8px;" data-i18n="storyCh3Body">Every customer who wears TRIVÉ becomes part of the story. Your photos and words live in our lookbook.</p></div>
      <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:20px;"><strong style="font-family:'Cinzel',serif;" data-i18n="storyCh4Title">04 • The Road Ahead</strong><p style="color:var(--ink-muted);font-size:13px;line-height:1.7;margin-top:8px;" data-i18n="storyCh4Body">New drops, new artwork, same promise — craft over noise, quality over quantity, always.</p></div>
    </div>
    <div style="text-align:center;background:linear-gradient(160deg,#171310,#2A2118);border-radius:20px;padding:38px 24px;">
      <p style="font-family:'Cinzel',serif;color:#E3B93E;font-size:clamp(19px,3vw,27px);line-height:1.5;max-width:760px;margin:0 auto;">"You were not born to follow the crowd.<br/>You were born to rule your own story."</p>
      <p style="color:rgba(246,242,234,.78);font-size:14px;margin:16px 0 20px;" data-i18n="storyCtaLine">Wear the heritage. Carry the story. Join Drop 01.</p><p style="color:#C9A227;font-family:'Cinzel',serif;letter-spacing:.08em;font-size:13px;margin:0 0 18px;">— DEV, FOUNDER • BHOPAL</p>
      <a href="#root-heroes" class="nw-btn" style="background:var(--gold-soft);color:#161412;border-color:var(--gold-soft);" data-i18n="storyCtaBtn">Shop Hero Pieces</a>
    </div>
  </div>`;
  document.getElementById("root-footer").innerHTML = `<div class="nw-footer"><div class="nw-footer-grid"><div><div style="font-family:'Cinzel',serif;font-size:22px;font-weight:800;letter-spacing:.18em;color:#F6F2EA;margin-bottom:8px;">TRIVÉ</div><p style="font-size:13px;" data-i18n="footTag1">Born to Rule • Archival Streetwear from Bhopal, India.</p><p style="font-size:13px;margin-top:10px;" data-i18n="footTag2">Heavyweight hoodies, oversized fits and back-first artwork.</p></div><div><h4 data-i18n="footShop">Shop</h4><a href="#root-heroes" data-i18n="navHeroes">Hero Pieces</a><a href="#root-hoodies" data-i18n="navHoodies">Hoodies</a><a href="#root-jackets" data-i18n="navJackets">Jackets</a><a href="#root-tees" data-i18n="navTees">Tees &amp; Sweatshirts</a><a href="#root-zip-hoodies" data-i18n="navZip">Zip Hoodies</a><a href="#root-lowerwear" data-i18n="navLower">Lowerwear</a><a href="#root-custom" data-i18n="navCustom">Custom Atelier</a><a href="#root-drop02" data-i18n="navDrop02">Drop 02</a><a href="#root-coming-soon" data-i18n="navComingSoon">Coming Soon</a><a href="#root-wardrobe" data-i18n="footWardrobe">Wardrobe Looks</a></div><div><h4 data-i18n="footAbout">About</h4><a href="#root-story" data-i18n="navStory">Our Story</a><a href="#root-reviews" data-i18n="navReviews">Reviews</a><a href="#root-faq">FAQ</a><button type="button" onclick="openPolicy('vision')" data-i18n="footVision">Our Vision</button><button type="button" onclick="openPolicy('contact')" data-i18n="footContact">Contact</button></div><div><h4 data-i18n="footPolicies">Policies &amp; Contact</h4><button type="button" onclick="openPolicy('shipping')" data-i18n="polShipping">Shipping Policy</button><button type="button" onclick="openPolicy('returns')" data-i18n="polReturns">Return and Refund Policy</button><button type="button" onclick="openPolicy('terms')" data-i18n="polTerms">Terms of Service</button><button type="button" onclick="openPolicy('privacy')" data-i18n="polPrivacy">Privacy Policy</button><button type="button" onclick="openPolicy('disclaimer')" data-i18n="polDisclaimer">Disclaimer</button><a href="https://instagram.com/the_trivestore" target="_blank" rel="noopener noreferrer">Instagram — @the_trivestore</a><a href="https://wa.me/919202142350" target="_blank" rel="noopener noreferrer">WhatsApp — +91 92021 42350</a><a href="mailto:support.trive@gmail.com">support.trive@gmail.com</a></div></div><div class="nw-footer-base"><span>© ${new Date().getFullYear()} TRIVÉ. <span data-i18n="footRights">All rights reserved.</span></span><span data-i18n="footDrop">Drop 01 • Born to Rule</span></div></div>`;
  document.getElementById("root-modals").innerHTML = `<div class="nw-modal-bg" id="nw-bag-modal" role="dialog" aria-modal="true" aria-label="Your bag" onclick="if(event.target===this) closeBag()"><div class="nw-modal-card"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong style="font-family:'Cinzel',serif;font-size:18px;" data-i18n="yourBag">YOUR BAG</strong><button type="button" onclick="closeBag()" aria-label="Close bag" style="background:none;border:none;font-size:20px;cursor:pointer;min-width:44px;min-height:44px;">✕</button></div><p id="nw-bag-note" role="alert" style="display:none;background:var(--bg-card);border:1px solid var(--gold);border-radius:10px;padding:10px 12px;font-size:13px;font-weight:700;margin:0 0 12px;"></p><div id="nw-bag-list" style="display:flex;flex-direction:column;gap:10px;max-height:260px;overflow-y:auto;"></div><div style="display:flex;gap:8px;margin-top:14px;"><button type="button" id="nw-pay-upi" class="nw-btn" style="flex:1;" onclick="setPay('UPI')" data-i18n="payUpiBtn">UPI Prepaid (₹0)</button><button type="button" id="nw-pay-cod" class="nw-btn ghost" style="flex:1;" onclick="setPay('COD')" data-i18n="payCodBtn">COD (+₹149)</button></div><div style="border-top:1px solid var(--border);padding-top:14px;margin-top:14px;display:flex;justify-content:space-between;align-items:center;"><strong id="nw-bag-total" style="font-size:17px;">Total: ₹0</strong><button type="button" id="nw-checkout-btn" class="nw-btn" onclick="openRealCheckout()">Proceed to Checkout →</button></div></div></div><div class="nw-modal-bg" id="nw-policy-modal" role="dialog" aria-modal="true" aria-label="Policy" onclick="if(event.target===this) this.classList.remove('open')"><div class="nw-modal-card"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong id="nw-pol-title" style="font-family:'Cinzel',serif;font-size:18px;">POLICY</strong><button type="button" onclick="document.getElementById('nw-policy-modal').classList.remove('open')" aria-label="Close policy" style="background:none;border:none;font-size:20px;cursor:pointer;min-width:44px;min-height:44px;">✕</button></div><div id="nw-pol-body" style="font-size:14px;color:var(--ink-muted);"></div></div></div><div class="nw-modal-bg" id="nw-track-modal" role="dialog" aria-modal="true" aria-label="Track order" onclick="if(event.target===this) this.classList.remove('open')"><div class="nw-modal-card" style="max-width:440px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><strong style="font-family:'Cinzel',serif;font-size:17px;" data-i18n="trackTitle">TRACK AWB</strong><button type="button" onclick="document.getElementById('nw-track-modal').classList.remove('open')" aria-label="Close tracking" style="background:none;border:none;font-size:20px;cursor:pointer;min-width:44px;min-height:44px;">✕</button></div><div style="display:flex;gap:8px;"><input type="text" id="nw-awb-input" aria-label="AWB tracking number" autocomplete="off" placeholder="Enter AWB..." style="flex:1;padding:10px;border-radius:10px;border:1px solid var(--border);" /><button type="button" class="nw-btn" onclick="const v=document.getElementById('nw-awb-input').value.trim(); if(v) window.open('https://courierupdates.com/?awb='+encodeURIComponent(v),'_blank','noopener') ;" data-i18n="trackBtn">Track</button></div><p style="font-size:12px;color:var(--ink-muted);margin:10px 0 0;" data-i18n="trackNote">Tracking opens courierupdates.com, an external courier-tracking site, with your AWB number. Prefer not to use it? Message us on WhatsApp with your order ID and we will check for you.</p></div></div><div class="nw-modal-bg" id="nw-product-modal" role="dialog" aria-modal="true" aria-label="Product details" onclick="if(event.target===this) closeProduct()"><div class="nw-modal-card" style="max-width:760px;"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong style="font-family:'Cinzel',serif;font-size:18px;" data-i18n="prodDetails">PRODUCT DETAILS</strong><button type="button" onclick="closeProduct()" aria-label="Close product details" style="background:none;border:none;font-size:20px;cursor:pointer;min-width:44px;min-height:44px;">✕</button></div><div id="nw-product-body"></div></div></div><div class="nw-modal-bg" id="nw-wish-modal" role="dialog" aria-modal="true" aria-label="Wishlist" onclick="if(event.target===this) closeWishlist()"><div class="nw-modal-card"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:12px;margin-bottom:14px;"><strong style="font-family:'Cinzel',serif;font-size:18px;" data-i18n="wishlist">🤍 WISHLIST</strong><button type="button" onclick="closeWishlist()" aria-label="Close wishlist" style="background:none;border:none;font-size:20px;cursor:pointer;min-width:44px;min-height:44px;">✕</button></div><div id="nw-wish-list" style="display:flex;flex-direction:column;gap:10px;max-height:320px;overflow-y:auto;"></div><a id="nw-wish-wa" class="nw-wa-btn" style="margin-top:14px;padding:12px;" href="#" target="_blank" rel="noopener noreferrer" data-i18n="wishSend">💬 Send wishlist on WhatsApp</a></div></div><div id="nw-bag-nudge" class="nw-bag-nudge" style="display:none;"><button type="button" class="nw-nudge-x" onclick="dismissBagNudge()" aria-label="Close">✕</button><strong data-i18n="nudgeTitle">You left something in your bag 🛍</strong><p data-i18n="nudgeBody">Complete your order — COD is available, and FIRST50 gives ₹300 off on orders of ₹2,500+.</p><div style="display:flex;gap:8px;"><button type="button" class="nw-btn" style="flex:1;" onclick="dismissBagNudge();openRealCheckout();" data-i18n="nudgeCheckout">Checkout →</button><a id="nw-nudge-wa" class="nw-wa-btn" style="flex:1;margin:0;padding:10px;" href="#" target="_blank" rel="noopener noreferrer">💬 WhatsApp Order</a></div></div><div class="nw-sticky-bar"><a href="#root-heroes" class="nw-sticky-shop" data-i18n="shopNow">🛍 Shop Now</a><a href="https://wa.me/919202142350?text=Hi%20TRIV%C3%89!%20I%20would%20like%20to%20place%20an%20order." target="_blank" rel="noopener noreferrer" class="nw-sticky-wa" data-i18n="waOrder">💬 WhatsApp Order</a></div>`;
}


function renderLookbook() {
  const track = document.getElementById("nw-lookbook-track");
  if (!track) return;
  const lookbookItems = [
    { id: "lb-18", img: "assets/lookbook/160970.svg", caption: "You Might Be Drunk // Lookbook 01" },
    { id: "lb-19", img: "assets/lookbook/160971.svg", caption: "You Might Be Drunk // Monochrome Edit" },
    { id: "lb-20", img: "assets/lookbook/160972.svg", caption: "You Might Be Drunk // Rooftop Fit" },
    { id: "lb-14", img: "assets/lookbook/160966.jpeg", caption: "Karan Arjun // Monochrome Edit" },
    { id: "lb-15", img: "assets/lookbook/160967.jpeg", caption: "Main Character // Balcony Drop" },
    { id: "lb-16", img: "assets/lookbook/160968.jpeg", caption: "Main Character // Noir Fit" },
    { id: "lb-17", img: "assets/lookbook/160969.jpeg", caption: "Karan Arjun // Street Fit" },
    { id: "lb-02", img: "assets/lookbook/160952.jpeg", caption: "Drop 01 // Street Edit" },
    { id: "lb-04", img: "assets/lookbook/160954.jpeg", caption: "Drop 01 // Studio & Street" },
    { id: "lb-06", img: "assets/lookbook/160957.svg", caption: "Drop 01 // Back Print Detail" },
    { id: "lb-07", img: "assets/lookbook/160958.jpeg", caption: "Drop 01 // Touring Fleece" },
    { id: "lb-08", img: "assets/lookbook/160959.jpeg", caption: "Drop 01 // On The Road" },
    { id: "lb-10", img: "assets/lookbook/160961.svg", caption: "Drop 01 // Everyday Drape" },
    { id: "lb-11", img: "assets/lookbook/160962.jpeg", caption: "Drop 01 // Unisex Fit" },
    { id: "lb-13", img: "assets/lookbook/160965.jpeg", caption: "TRIVÉ // Community & Crew" }
];
  const makeCards = dup => lookbookItems.map(item =>
    `<button type="button" class="nw-look" ${dup?'tabindex="-1" aria-hidden="true"':`aria-label="View ${item.caption} in the catalogue"`} onclick="document.getElementById('root-hoodies').scrollIntoView({behavior:'smooth'})" style="text-align:left;padding:0;font:inherit;color:inherit;"><img src="${item.img}" alt="${dup?"":item.caption}" loading="lazy" onerror="if(!this.dataset.tried){this.dataset.tried='1';this.src=this.src.replace('.jpeg','.png');}else if(this.dataset.tried==='1'){this.dataset.tried='2';this.src=this.src.replace('.png','.jpg');}else{this.parentElement.style.display='none';}"  decoding="async" /><span>${item.caption}</span></button>`
  ).join("");
  track.innerHTML = makeCards(false) + `<div aria-hidden="true" style="display:contents;">${makeCards(true)}</div>`;
}

function buildCard(p, hero) {
  const cI = colorIdx[p.id] || 0;
  const sz = sizeIdx[p.id] || "L";
  const c = p.colors?.[cI] || { name: "Standard", hex: "#18181b", images: [""] };
  const b = c.images[0] || "";
  const f = c.images[1] || c.images[0] || "";
  const m = showFront ? f : b;
  const h = showFront ? b : f;
  const isSoon = (p.tag || "").toLowerCase().includes("coming soon");
  const sw = (p.colors || []).map((col, idx) =>
    `<button type="button" class="nw-swatch ${idx === cI ? "active" : ""}" style="background:${nwEsc(col.hex)};" title="${nwEsc(col.name)}" aria-label="Colour ${nwEsc(col.name)}" aria-pressed="${idx===cI}" data-fk="sw-${p.id}-${idx}" onclick="pickColor(this,'${p.id}',${idx})"></button>`
  ).join("");
  const sl = (Array.isArray(p.sizes)&&p.sizes.length?p.sizes:["S", "M", "L", "XL", "XXL"]).map(s =>
    `<button type="button" class="nw-size ${s === sz ? "active" : ""}" aria-label="Size ${s}" aria-pressed="${s===sz}" data-fk="sz-${p.id}-${s}" onclick="pickSize(this,'${p.id}','${s}')">${s}</button>`
  ).join("");
  const gsmMatch = ((p.desc || "") + " " + (p.tag || "")).match(/(\d{3}(?:[–-]\d{3})?)\s*GSM/i);
  const fitMatch = (p.desc || "").match(/(boxy oversized|oversized|drop-shoulder|relaxed|wide-leg|cuffed)/i);
  const infoBits = [gsmMatch ? gsmMatch[1] + " GSM" : null, fitMatch ? fitMatch[1].replace(/^./, ch => ch.toUpperCase()) + " fit" : null, isSoon ? "Drop 03" : (nwIsHi() ? "COD उपलब्ध" : "COD available")].filter(Boolean);
  const infoLine = `<div style="font-size:12px;color:var(--ink-muted);margin:2px 0 4px;">${infoBits.join(" • ")}</div>`;
  const waText = encodeURIComponent(`Hi TRIVÉ! I would like to order this: ${p.name} — ₹${p.price}, Size ${sz}, Colour ${c.name}`);
  const actionBtn = isSoon
    ? `<button type="button" class="nw-add" disabled style="opacity:.55;cursor:not-allowed;">${nwIsHi()?"जल्द आ रहा है // ड्रॉप 03":"Coming Soon // Drop 03"}</button>`
    : `<button type="button" class="nw-add" onclick="addProd('${p.id}')">+ ${nwIsHi()?"जोड़ें":"Add"} (${nwEsc(c.name)} / ${sz})</button><a class="nw-wa-btn" href="https://wa.me/919202142350?text=${waText}" target="_blank" rel="noopener noreferrer">💬 ${nwIsHi()?"व्हाट्सएप पर ऑर्डर करें":"Order on WhatsApp"}</a>`;
  const wished = getWishlist().includes(p.id);
  return `<article class="nw-card${hero ? " nw-hero-card" : ""}" data-name="${nwEsc(p.name.toLowerCase())}" data-search="${nwEsc((p.name+" "+(p.category||"")+" "+(p.tag||"")+" "+(p.desc||"")).toLowerCase())}" data-cat="${(p.category || "").toLowerCase().replace(/\s+/g, "")}"><div class="nw-img"><span class="nw-tag">${nwEsc((p.tag||"Drop 01").replace(/^Deal for the Day$/,"Drop 01").replace(/^New Drop/,"Drop 01"))}</span><button type="button" class="nw-heart${wished ? " active" : ""}" aria-label="${wished ? "Remove" : "Add"} ${nwEsc(p.name)} ${wished ? "from" : "to"} wishlist" title="Add to wishlist" aria-pressed="${wished}" onclick="toggleWish('${p.id}',event)">${wished ? "❤️" : "🤍"}</button><img src="${nwImg(m)}" alt="${nwEsc(p.name)} — TRIVÉ streetwear" width="800" height="1000" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.classList.add('loaded')" ${f!==b?`onmouseover="this.src='${nwImg(f)}'" onmouseout="this.src='${nwImg(b)}'"`:""} tabindex="0" role="button" aria-label="View ${nwEsc(p.name)}" onclick="openProduct('${p.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProduct('${p.id}');}" style="cursor:pointer;" /></div><div class="nw-body"><button type="button" style="font-size:15px;cursor:pointer;background:none;border:none;padding:0;text-align:left;font-weight:700;color:inherit;" onclick="openProduct('${p.id}')">${nwEsc(p.name)}</button>${infoLine}${hero ? `<div class="nw-limited">${nwIsHi()?"ड्रॉप 01 का खास पीस":"Drop 01 signature piece"}</div>` : ""}<div style="margin:6px 0;"><strong style="font-size:16px;">₹${Number(p.price).toLocaleString("en-IN")}</strong></div><div class="nw-swatches">${sw}</div><div class="nw-sizes">${sl}</div>${actionBtn}</div></article>`;
}

function renderComingSoon() {
  const grid = document.getElementById("nw-coming-grid");
  if (!grid || typeof PRODUCTS === "undefined") return;
  const soon = PRODUCTS.filter(p => (p.tag || "").toLowerCase().includes("coming soon"));
  grid.innerHTML = soon.map(p => {
    const img = (p.colors && p.colors[0] && p.colors[0].images && p.colors[0].images[0]) || "";
    const wa = "https://wa.me/919202142350?text=" + encodeURIComponent(`Hi TRIVÉ! Please notify me when ${p.name} launches.`);
    return `<article class="nw-soon-card"><div class="nw-img"><span class="nw-tag">Drop 03</span><img src="${nwImg(img)}" alt="${escHtml(p.name)} — coming soon with Drop 03" width="800" height="1000" loading="lazy" decoding="async" onload="this.classList.add('loaded')" onerror="this.classList.add('loaded')" /></div><div class="nw-body"><strong style="font-size:15px;">${escHtml(p.name)}</strong><div style="font-size:12px;color:var(--ink-muted);margin:4px 0;">${nwIsHi()?"ड्रॉप 03 के साथ जल्द आ रहा है":"Coming soon with Drop 03"}</div>${p.price ? `<div style="margin:6px 0;"><strong style="font-size:16px;">₹${Number(p.price).toLocaleString("en-IN")}</strong></div>` : ""}<a class="nw-wa-btn" href="${wa}" target="_blank" rel="noopener noreferrer">💬 ${nwIsHi()?"व्हाट्सएप पर सूचना दें":"Notify Me on WhatsApp"}</a></div></article>`;
  }).join("");
}
function toggleComingSoon() {
  const wrap = document.getElementById("nw-coming-wrap"), btn = document.getElementById("nw-coming-btn");
  if (!wrap || !btn) return;
  const open = wrap.hidden;
  wrap.hidden = !open;
  btn.setAttribute("aria-expanded", String(open));
  const hi = (localStorage.getItem("trive_lang") || "en") === "hi";
  btn.textContent = open ? (hi ? "छिपाएँ" : "Hide") : (hi ? "आने वाला संग्रह देखें" : "See What's Coming");
  if (open) wrap.classList.add("nw-coming-open"); else wrap.classList.remove("nw-coming-open");
}

function restorePickFocus(scopeId,key){requestAnimationFrame(()=>{const scope=scopeId?document.getElementById(scopeId):document;const el=scope&&scope.querySelector('[data-fk="'+key+'"]');if(el)el.focus({preventScroll:true});});}
function pickColor(el,id,idx){const sid=(el.closest('.nw-grid,#nw-product-body')||{}).id||'';colorIdx[id]=idx;renderCatalogs();if(sid==='nw-product-body')openProduct(id);restorePickFocus(sid,'sw-'+id+'-'+idx);}
function pickSize(el,id,sz){const sid=(el.closest('.nw-grid,#nw-product-body')||{}).id||'';sizeIdx[id]=sz;renderCatalogs();if(sid==='nw-product-body')openProduct(id);restorePickFocus(sid,'sz-'+id+'-'+sz);}
function renderCatalogs() {
  if (typeof PRODUCTS === "undefined" || !Array.isArray(PRODUCTS)) return;
  const norm = p => (p.category || "").toLowerCase().replace(/\s+/g, "");

  const hoodieEl = document.getElementById("nw-hoodie-grid");
  const zipEl = document.getElementById("nw-zip-grid");
  const jacketEl = document.getElementById("nw-jacket-grid");
  const teeEl = document.getElementById("nw-tee-grid");
  const lowerEl = document.getElementById("nw-lower-grid");
  const shirtEl = document.getElementById("nw-shirt-grid");
  const visible = p => !(p.tag || "").toLowerCase().includes("coming soon");

  const heroFirst = list => { const heroes = ["Karan Arjun","Wabi Sabi","Break The Pattern","Who Cares","Too Sexy","Millionaire In Progress","Child of God","Mohmaya"]; const rank = p => { const i = heroes.findIndex(h => p.name.toLowerCase().includes(h.toLowerCase())); return i === -1 ? 99 : i; }; return [...list].sort((a,b) => rank(a) - rank(b)); };
  if (hoodieEl) hoodieEl.innerHTML = heroFirst(PRODUCTS.filter(p => norm(p) === "hoodie" && visible(p))).map(buildCard).join("");
  if (zipEl) zipEl.innerHTML = PRODUCTS.filter(p => ["ziphoodie", "zip-hoodie"].includes(norm(p)) && visible(p)).map(buildCard).join("");
  if (jacketEl) jacketEl.innerHTML = PRODUCTS.filter(p => norm(p) === "jacket" && visible(p)).map(buildCard).join("");
  if (teeEl) teeEl.innerHTML = heroFirst(PRODUCTS.filter(p => ["tshirt", "t-shirt", "sweatshirt"].includes(norm(p)) && visible(p))).map(buildCard).join("");
  if (shirtEl) shirtEl.innerHTML = PRODUCTS.filter(p => norm(p) === "shirt" && visible(p)).map(buildCard).join("");
  if (lowerEl) lowerEl.innerHTML = PRODUCTS.filter(p => ["lower", "lowerwear"].includes(norm(p)) && visible(p)).map(buildCard).join("");
  markExtras("nw-hoodie-grid", 8); markExtras("nw-tee-grid", 8);
  if (typeof renderHeroes === "function") renderHeroes();
  applyFilters();
}

function setSearch(v){searchQuery=(v||"").trim().toLowerCase();applyFilters();}
function quickSearch(v){const el=document.getElementById("nw-search");if(el)el.value=v;setSearch(v);const s=document.getElementById("root-heroes");if(s)s.scrollIntoView({behavior:"smooth"});}
const NW_SYNONYMS={hoodie:["hoodie","hoodies","hudi","sweatshirt"],zip:["zip","zipper","zip-up"],jacket:["jacket","varsity","outerwear"],tee:["tee","t-shirt","tshirt","t shirt"],jogger:["jogger","joggers","sweatpants","track","lower"],pant:["pant","pants","sweatpants","jogger","lower"],black:["black","onyx"],white:["white","chalk"],oversized:["oversized","boxy","drop-shoulder"]};
function searchMatches(hay){
  if(!searchQuery)return true;
  const words=searchQuery.split(/\s+/).filter(Boolean);
  return words.every(w=>{
    if(hay.includes(w))return true;
    const syn=Object.keys(NW_SYNONYMS).find(k=>NW_SYNONYMS[k].includes(w));
    if(syn)return NW_SYNONYMS[syn].some(s=>hay.includes(s));
    // light typo tolerance: shared 4-letter prefix
    return w.length>=5 && hay.split(/[^a-z0-9]+/).some(h=>h.length>=5 && h.slice(0,4)===w.slice(0,4));
  });
}
function setFilter(f,btn){activeFilter=f;document.querySelectorAll(".nw-chip").forEach(c=>{c.classList.toggle("active",c===btn);c.setAttribute("aria-pressed",String(c===btn));});applyFilters();if(f!=="all"){const map={hoodie:"root-hoodies",zip:"root-zip-hoodies",jacket:"root-jackets",tee:"root-tees",shirt:"root-shirts",lower:"root-lowerwear"};const el=document.getElementById(map[f]);if(el)el.scrollIntoView({behavior:"smooth"});}}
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
    const grid=card.closest(".nw-grid"); const curatedHidden=card.dataset.extra==="1" && !(grid&&expandedGrids.has(grid.id)) && !searchQuery && activeFilter==="all";
    const show=searchMatches(card.dataset.search||card.dataset.name||"")&&catMatches(card.dataset.cat||"")&&!curatedHidden;
    card.style.display=show?"":"none";
    if(show)anyVisible=true;
  });
  ["root-heroes","root-hoodies","root-zip-hoodies","root-jackets","root-tees","root-lowerwear"].forEach(id=>{
    const sec=document.getElementById(id);if(!sec)return;
    const has=[...sec.querySelectorAll(".nw-card")].some(c=>c.style.display!=="none");
    sec.style.display=has?"":"none";
  });
  const filtering=!!searchQuery||activeFilter!=="all";
  ["root-drop01","root-custom","root-drop02","root-coming-soon","root-lookbook","root-reviews","root-story","root-faq","root-wardrobe"].forEach(id=>{
    const sec=document.getElementById(id);if(sec)sec.style.display=filtering?"none":"";
  });
  const nr=document.getElementById("nw-no-results");
  if(nr)nr.style.display=anyVisible?"none":"block";
  const sc=document.getElementById("nw-search-count");
  if(sc){const names=new Set([...document.querySelectorAll(".nw-card")].filter(c=>c.style.display!=="none").map(c=>c.dataset.name));sc.textContent=(searchQuery||activeFilter!=="all")?names.size+" product"+(names.size===1?"":"s")+" found":"";}
}

function addProd(id){const p=PRODUCTS.find(x=>x.id===id);if(!p||(p.tag||"").toLowerCase().includes("coming soon"))return;if(window.triveTrack)triveTrack('AddToCart',{value:p.price,ids:[p.id],name:p.name});const c=p.colors[colorIdx[id]||0]||p.colors[0],sz=sizeIdx[id]||"L",found=nwBag.find(i=>i.id===p.id&&i.color===c.name&&i.size===sz);if(found)found.quantity=Math.min(10,found.quantity+1);else nwBag.push({id:p.id,sku:p.sku,name:p.name,price:p.price,color:c.name,size:sz,image:nwImg(c.images[0]),quantity:1});saveBag();openBag()}
function updateCustomPreview(){const[l,p]=document.getElementById("cust-garment").value.split("|");const el=document.getElementById("cust-preview-txt");el.textContent=document.getElementById("cust-text").value||"BORN TO RULE";el.style.color=document.getElementById("cust-ink").value;document.getElementById("cust-price-lbl").textContent=`₹${Number(p).toLocaleString("en-IN")} (${nwIsHi()?"केवल UPI प्रीपेड":"UPI Prepaid Only"})`}
function addCustomToBag(){if(window.triveTrack)triveTrack('AddToCart',{value:Number(document.getElementById('cust-garment').value.split('|')[1])||0,ids:['custom-atelier'],name:'Custom Atelier'});const[l,p]=document.getElementById("cust-garment").value.split("|");const txt=(document.getElementById("cust-text").value||"BORN TO RULE").trim().replace(/[<>"']/g,"").slice(0,26)||"BORN TO RULE";nwBag.push({id:"cust-"+Date.now(),sku:"TRV-CUSTOM-01",name:`${l} ["${txt}"]`,price:Number(p),color:"Bespoke UPI Only",size:document.getElementById("cust-size").value,image:"assets/Main/banner.svg",quantity:1});if(payMode==="COD")setPay("UPI");saveBag();openBag()}

function setPay(m) {
  if (m === "COD" && nwBag.some(i => i.sku === "TRV-CUSTOM-01")) {
    const note=document.getElementById("nw-bag-note"); if(note){note.textContent=localStorage.getItem("trive_lang")==="hi" ? "कस्टम एटेलियर के 1-of-1 पीस केवल UPI प्रीपेड पर उपलब्ध हैं।" : "Custom Atelier 1-of-1 pieces are available on UPI Prepaid only."; note.style.display="block";}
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
function changeQty(idx,delta){const i=nwBag[idx];if(!i)return;i.quantity=Math.max(1,Math.min(10,(i.quantity||1)+delta));saveBag()}

function renderBag() {
  document.getElementById("nw-bag-count").textContent = nwBag.reduce((s, i) => s + (i.quantity || 1), 0);
  const sub = nwBag.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
  const fee = (payMode === "COD" && sub > 0) ? 149 : 0;
  const minCoupon = 2500;
  const rem = Math.max(0, minCoupon - sub);

  const promoHint = sub === 0
    ? ""
    : rem > 0
      ? `<div style="background:rgba(212,175,55,.12);border:1px solid var(--gold);color:var(--ink);padding:8px 12px;border-radius:10px;font-size:12px;margin-top:6px;">${nwIsHi()?`एक और जोड़ें — <strong>FIRST50 से ₹300 की छूट</strong> से केवल <strong>₹${rem.toLocaleString("en-IN")}</strong> दूर हैं (₹2,500+ के ऑर्डर पर)`:`Add one more — only <strong>₹${rem.toLocaleString("en-IN")}</strong> away from <strong>₹300 off with FIRST50</strong> (on orders of ₹2,500+)`}</div>`
      : `<div style="background:rgba(37,211,102,.14);border:1px solid #25D366;color:var(--ink);padding:8px 12px;border-radius:10px;font-size:12px;margin-top:6px;">${nwIsHi()?"🎉 आप <strong>FIRST50 से ₹300 की छूट</strong> के पात्र हैं — चेकआउट पर कोड लगाना न भूलें!":"🎉 You qualify for <strong>₹300 off with FIRST50</strong> — do not forget to apply the code at checkout!"}</div>`;

  let bundleHint = "";
  if (nwBag.length && sub < minCoupon && typeof PRODUCTS !== "undefined") {
    const hasLower = nwBag.some(i => { const pr = PRODUCTS.find(x => x.id === i.id); return pr && (pr.category || "").toLowerCase() === "lower"; });
    if (!hasLower) {
      const lower = PRODUCTS.filter(x => (x.category || "").toLowerCase() === "lower" && !(x.tag || "").toLowerCase().includes("coming soon")).sort((a, b) => a.price - b.price)[0];
      if (lower) bundleHint = `<div style="background:var(--bg-card);border:1px dashed var(--gold);border-radius:10px;padding:10px 12px;font-size:12px;margin-top:6px;">${nwIsHi()?`लुक पूरा करें: <strong>${escHtml(lower.name)}</strong> जोड़ें (₹${Number(lower.price).toLocaleString("en-IN")})${sub + lower.price >= minCoupon ? " और आपका बैग ₹2,500 पार कर जाएगा — फिर FIRST50 से ₹300 की छूट मिलेगी" : ""}.`:`Complete the look: add <strong>${escHtml(lower.name)}</strong> (₹${Number(lower.price).toLocaleString("en-IN")})${sub + lower.price >= minCoupon ? " and your bag crosses ₹2,500 — FIRST50 then gives ₹300 off" : ""}.`} <button type="button" onclick="addProd('${lower.id}')" style="background:none;border:none;color:var(--gold);font-weight:800;cursor:pointer;padding:0;">${nwIsHi()?"जोड़ें →":"Add it →"}</button></div>`;
    }
  }
  document.getElementById("nw-bag-total").textContent = `${nwIsHi()?"कुल":"Total"}: ₹${(sub + fee).toLocaleString("en-IN")}${fee?(nwIsHi()?" (COD ₹149 सहित)":" (includes COD ₹149)"):""}`;
  document.getElementById("nw-bag-list").innerHTML = (nwBag.length
    ? nwBag.map((i, idx) => `<div style="display:flex;justify-content:space-between;align-items:center;background:var(--bg-card);padding:10px;border-radius:10px;"><div><strong style="font-size:13px;">${nwEsc(i.name)}</strong><div style="font-size:12px;color:var(--ink-muted);">${nwEsc(i.color)} • ${nwEsc(i.size)} × ${i.quantity || 1}</div></div><div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;align-items:center;gap:2px;border:1px solid var(--border);border-radius:999px;padding:2px;"><button type="button" aria-label="Decrease quantity" onclick="changeQty(${idx},-1)" style="width:36px;height:36px;border:none;background:none;font-weight:800;cursor:pointer;">−</button><strong style="min-width:18px;text-align:center;font-size:13px;">${i.quantity || 1}</strong><button type="button" aria-label="Increase quantity" onclick="changeQty(${idx},1)" style="width:36px;height:36px;border:none;background:none;font-weight:800;cursor:pointer;">+</button></span><strong>₹${(i.price * (i.quantity || 1)).toLocaleString("en-IN")}</strong><button type="button" aria-label="Remove item" onclick="removeItem(${idx})" style="background:none;border:none;color:var(--vermilion);font-weight:700;cursor:pointer;">✕</button></div></div>`).join("")
    : `<p style="color:var(--ink-muted);font-size:14px;">${nwIsHi()?"बैग खाली है।":"Bag is empty."}</p>`) + promoHint + bundleHint;
  const coBtn=document.getElementById("nw-checkout-btn"); if(coBtn){coBtn.disabled=!nwBag.length; coBtn.textContent=nwBag.length?(nwIsHi()?"चेकआउट पर जाएँ →":"Proceed to Checkout →"):(nwIsHi()?"बैग खाली है":"Bag is empty"); coBtn.style.opacity=nwBag.length?"1":".45"; coBtn.style.cursor=nwBag.length?"pointer":"not-allowed";}
}

function openRealCheckout() {if (!nwBag.length) return;saveBag();localStorage.setItem("trive_pay_mode", payMode);window.location.href = "checkout.html";}
function openPolicy(k){const src=(localStorage.getItem("trive_lang")==="hi"&&NW_DATA.policiesHi)?NW_DATA.policiesHi:NW_DATA.policies;const[t,b]=src[k]||NW_DATA.policies[k]||["TRIVÉ",""];document.getElementById("nw-pol-title").textContent=t;document.getElementById("nw-pol-body").innerHTML=`<p>${b}</p>`;document.getElementById("nw-policy-modal").classList.add("open")}
function openTrackModal(){document.getElementById("nw-track-modal").classList.add("open")}



function deliveryEstimate(){
  const fmt=d=>d.toLocaleDateString(nwIsHi()?"hi-IN":"en-IN",{day:"numeric",month:"short"});
  const addBiz=(d,n)=>{const x=new Date(d);let added=0;while(added<n){x.setDate(x.getDate()+1);if(x.getDay()!==0)added++;}return x;};
  const now=new Date();
  return nwIsHi() ? "आज ऑर्डर करें — "+fmt(addBiz(now,2))+" तक भेजा जाएगा, डिलीवरी "+fmt(addBiz(now,7))+" से "+fmt(addBiz(now,9))+" तक अपेक्षित है (डिस्पैच के बाद 5–7 कार्यदिवस)।" : "Order today — dispatch by "+fmt(addBiz(now,2))+", delivery expected "+fmt(addBiz(now,7))+" to "+fmt(addBiz(now,9))+" (5–7 business days after dispatch).";
}
function relatedProducts(p){
  const buyable=x=>x.id!==p.id&&!(x.tag||"").toLowerCase().includes("coming soon");
  const isLower=x=>(x.category||"").toLowerCase()==="lower";
  const pool=PRODUCTS.filter(buyable);
  const cross=isLower(p)?pool.filter(x=>!isLower(x)):pool.filter(isLower);
  const same=pool.filter(x=>(x.category||"")===(p.category||""));
  const picks=[];[...cross.slice(0,2),...same].forEach(x=>{if(picks.length<3&&!picks.includes(x))picks.push(x);});
  return picks;
}
function rememberViewed(id){
  try{let v=JSON.parse(localStorage.getItem("trive_recent")||"[]");v=[id,...v.filter(x=>x!==id)].slice(0,6);localStorage.setItem("trive_recent",JSON.stringify(v));return v;}catch(e){return[];}
}

function nwIsHi(){ try{return localStorage.getItem("trive_lang")==="hi";}catch(e){return false;} }
function nwHiDesc(p){
  const catMap={hoodie:"हुडी","zip-hoodie":"ज़िप हुडी","zip hoodie":"ज़िप हुडी",zip:"ज़िप हुडी",lower:"लोअरवियर",jacket:"जैकेट",tee:"टी-शर्ट","t-shirt":"टी-शर्ट",shirt:"शर्ट",lowerwear:"लोअरवियर",sweatpants:"स्वेटपैंट",joggers:"जॉगर",sweatshirt:"स्वेटशर्ट"};
  const cat=catMap[String(p.category||"").toLowerCase()]||"पीस";
  const gsm=((p.desc||"")+" "+(p.tag||"")).match(/(\d{3}(?:[–-]\d{3})?)\s*GSM/i);
  const fit=(p.desc||"").match(/(boxy oversized|oversized|drop-shoulder|relaxed|wide-leg|cuffed)/i);
  const fitHi=fit?{"boxy oversized":"बॉक्सी ओवरसाइज़्ड","oversized":"ओवरसाइज़्ड","drop-shoulder":"ड्रॉप-शोल्डर","relaxed":"रिलैक्स्ड","wide-leg":"वाइड-लेग","cuffed":"कफ़्ड"}[fit[1].toLowerCase()]:"";
  const bits=[gsm?gsm[1]+" GSM हेवीवेट कपड़ा":null, fitHi?fitHi+" फ़िट":null, (p.colors&&p.colors.length)?p.colors.length+" रंग विकल्प":null].filter(Boolean);
  return "TRIVÉ "+cat+(bits.length?" — "+bits.join(", ")+".":".")+" डिज़ाइन ही इस पीस की पहचान है।";
}

function escHtml(s){return String(s||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
let lastViewedId = "";
function openProduct(id){
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  if (window.triveTrack && lastViewedId !== p.id) { lastViewedId = p.id; triveTrack("ViewContent", { value: p.price, ids: [p.id], name: p.name }); }
  const cI = colorIdx[p.id] || 0, sz = sizeIdx[p.id] || "L";
  const c = p.colors?.[cI] || {name:"Standard",images:[""]};
  const isSoon = (p.tag || "").toLowerCase().includes("coming soon");
  const gsmMatch = ((p.desc || "") + " " + (p.tag || "")).match(/(\d{3}(?:[–-]\d{3})?)\s*GSM/i);
  const sw = (p.colors || []).map((col, idx) => `<button type="button" class="nw-swatch ${idx===cI?"active":""}" style="background:${col.hex};" title="${escHtml(col.name)}" aria-label="Colour ${escHtml(col.name)}" aria-pressed="${idx===cI}" data-fk="sw-${p.id}-${idx}" onclick="pickColor(this,'${p.id}',${idx})"></button>`).join("");
  const sl = (Array.isArray(p.sizes)&&p.sizes.length?p.sizes:["S","M","L","XL","XXL"]).map(s => `<button type="button" class="nw-size ${s===sz?"active":""}" aria-label="Size ${s}" aria-pressed="${s===sz}" data-fk="sz-${p.id}-${s}" onclick="pickSize(this,'${p.id}','${s}')">${s}</button>`).join("");
  document.getElementById("nw-product-body").innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;">
      <div><div class="nw-img nw-flip-wrap" style="border-radius:14px;cursor:pointer;" onclick="flipModalImage()" title="Tap to view the front and back"><span class="nw-tag">${escHtml((p.tag||"Drop 01").replace(/^Deal for the Day$/,"Drop 01").replace(/^New Drop/,"Drop 01"))}</span><img id="nw-modal-img" src="${nwImg(c.images[0] || "")}" alt="${escHtml(p.name)}" class="loaded nw-flip-img"  decoding="async" /><span id="nw-flip-label" class="nw-flip-label">${[...new Set((c.images||[]).filter(Boolean))].length>1?"Back view • Tap to see the front":"Product view"}</span></div>${[...new Set((c.images||[]).filter(Boolean))].length>1?`<button type="button" class="nw-btn ghost" style="width:100%;margin-top:10px;" onclick="flipModalImage()">🔄 View Front / Back</button>`:""}<button type="button" class="nw-btn ghost" style="width:100%;margin-top:8px;" onclick="toggleWish('${p.id}',event);openProduct('${p.id}');">${getWishlist().includes(p.id) ? "❤️ Saved to wishlist" : "🤍 Add to wishlist"}</button></div>
      <div>
        <strong style="font-size:20px;">${escHtml(p.name)}</strong>
        <div style="margin:8px 0;"><strong style="font-size:20px;">₹${Number(p.price).toLocaleString("en-IN")}</strong></div>
        <p style="font-size:14px;color:var(--ink-muted);">${escHtml(nwIsHi()?nwHiDesc(p):(p.desc || ""))}</p>
        ${gsmMatch ? `<p style="font-size:13px;margin-top:8px;"><strong>${nwIsHi()?"कपड़ा:":"Fabric:"}</strong> ${gsmMatch[1]} GSM</p>` : ""}
        <p style="font-size:13px;margin-top:4px;"><strong>${nwIsHi()?"रंग:":"Colour:"}</strong> ${escHtml(c.name)}</p>
        <div class="nw-swatches">${sw}</div>
        <p style="font-size:13px;"><strong>${nwIsHi()?"साइज़:":"Size:"}</strong> ${sz} <span style="color:var(--ink-muted);">${nwIsHi()?"(बॉक्सी ओवरसाइज़्ड फ़िट — अपना सामान्य साइज़ लें, या साफ़ फ़िट के लिए एक साइज़ छोटा लें)":"(boxy oversized fit — take your regular size, or size down one for a cleaner fit)"}</span></p>
        <div class="nw-sizes" style="margin-top:8px;">${sl}</div>
        <ul style="font-size:13px;color:var(--ink-muted);margin:10px 0 14px 18px;line-height:1.7;">
          <li>${nwIsHi()?"डिस्पैच 24–48 कार्य-घंटे • डिस्पैच के बाद डिलीवरी 5–7 कार्य-दिवस":"Dispatch 24–48 business hours • Delivery 5–7 business days after dispatch"}</li>
          ${isSoon?"<li>Not on sale yet — join the notify list on WhatsApp.</li>":(nwIsHi()?"<li>COD उपलब्ध (+₹149) • UPI प्रीपेड ₹0 शुल्क</li>":"<li>COD available (+₹149) • UPI prepaid ₹0 fee</li>")}
          <li>${nwIsHi()?"7-दिन साइज़ एक्सचेंज (बिना पहना, टैग सहित)":"7-day size exchange (unworn, tags intact)"}</li>
          <li>${nwIsHi()?"FIRST50: ₹2,500 या अधिक के ऑर्डर पर ₹300 छूट — चेकआउट पर कोड FIRST50":"FIRST50: ₹300 off on orders of ₹2,500 or more — code FIRST50 at checkout"}</li>
          <li>${nwIsHi()?"स्टूडियो प्रीव्यू छवि — डिलीवरी पर रंग और प्रिंट की जगह थोड़ी भिन्न हो सकती है।":"Studio preview image — colour and print placement can vary slightly on delivery."}</li><li><a href="#root-reviews" onclick="closeProduct()" style="color:var(--gold);font-weight:700;">${nwIsHi()?"असली ग्राहक डिलीवरी फ़ोटो देखें ↓":"See real customer delivery photos ↓"}</a></li>
        </ul>
        ${isSoon ? `<a class="nw-wa-btn" style="padding:12px;" href="https://wa.me/919202142350?text=${encodeURIComponent(`Hi TRIVÉ! Please notify me when ${p.name} launches.`)}" target="_blank" rel="noopener noreferrer">💬 Notify Me on WhatsApp</a>` : `<button type="button" class="nw-add" onclick="addProd('${p.id}'); closeProduct();">+ Add to Bag (${escHtml(c.name)} / ${sz})</button><a class="nw-wa-btn" style="margin-top:8px;padding:11px;" href="https://wa.me/919202142350?text=${encodeURIComponent(`Hi TRIVÉ! I would like to order this: ${p.name} — ₹${p.price}, Size ${sz}, Colour ${c.name}`)}" target="_blank" rel="noopener noreferrer">💬 Order on WhatsApp</a><button type="button" class="nw-btn ghost" style="width:100%;margin-top:8px;" onclick="shareProduct('${p.id}',this)">🔗 Share this product</button>`}
        ${isSoon?"":`<p style="font-size:13px;margin-top:12px;background:rgba(201,162,39,.12);border:1px solid var(--gold);border-radius:10px;padding:10px 12px;">🚚 ${deliveryEstimate()}</p>`}
        ${isSoon ? "" : `<div class="nw-modal-sticky"><strong>₹${Number(p.price).toLocaleString("en-IN")}</strong><button type="button" class="nw-add" style="flex:1;" onclick="addProd('${p.id}'); closeProduct();">Add to Bag (${escHtml(c.name)} / ${sz})</button></div>`}
        <details style="margin-top:12px;border:1px solid var(--border);border-radius:10px;padding:10px 12px;">
          <summary style="cursor:pointer;font-weight:700;font-size:13px;">Size guide (inches) — boxy oversized fit</summary>
          <table style="width:100%;border-collapse:collapse;font-size:12px;margin-top:10px;text-align:center;">
            <tr><th style="padding:6px;border:1px solid var(--border);">Size</th><th style="padding:6px;border:1px solid var(--border);">Chest</th><th style="padding:6px;border:1px solid var(--border);">Length</th><th style="padding:6px;border:1px solid var(--border);">Shoulder</th></tr>
            <tr><td style="padding:6px;border:1px solid var(--border);">S</td><td style="padding:6px;border:1px solid var(--border);">42</td><td style="padding:6px;border:1px solid var(--border);">27</td><td style="padding:6px;border:1px solid var(--border);">20.5</td></tr>
            <tr><td style="padding:6px;border:1px solid var(--border);">M</td><td style="padding:6px;border:1px solid var(--border);">44</td><td style="padding:6px;border:1px solid var(--border);">28</td><td style="padding:6px;border:1px solid var(--border);">21.5</td></tr>
            <tr><td style="padding:6px;border:1px solid var(--border);">L</td><td style="padding:6px;border:1px solid var(--border);">46</td><td style="padding:6px;border:1px solid var(--border);">29</td><td style="padding:6px;border:1px solid var(--border);">22.5</td></tr>
            <tr><td style="padding:6px;border:1px solid var(--border);">XL</td><td style="padding:6px;border:1px solid var(--border);">48</td><td style="padding:6px;border:1px solid var(--border);">30</td><td style="padding:6px;border:1px solid var(--border);">23.5</td></tr>
          </table>
          <p style="font-size:12px;color:var(--ink-muted);margin-top:8px;">We do not publish model height or worn size yet, so judge fit by these garment measurements, not by the photo. Take your regular size for the signature drape, or size down one for a cleaner fit. XXL is available on most styles — ask on WhatsApp for exact measurements. 7-day size exchange on unworn pieces with tags intact.</p>
        </details>
      </div>
    </div>
    <div style="margin-top:22px;border-top:1px solid var(--border);padding-top:16px;">
      <strong style="font-size:14px;letter-spacing:.06em;">COMPLETE THE LOOK</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;margin-top:12px;">
      ${relatedProducts(p).map(r=>{const img=(r.colors&&r.colors[0]&&r.colors[0].images&&r.colors[0].images[0])||"";return `<button type="button" onclick="openProduct('${r.id}')" style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:10px;cursor:pointer;text-align:left;"><img src="${nwImg(img)}" alt="${escHtml(r.name)}" loading="lazy" style="width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:8px;display:block;" onerror="this.style.display='none'"  decoding="async" /><span style="display:block;font-size:12px;font-weight:700;margin-top:8px;">${escHtml(r.name)}</span><span style="display:block;font-size:12px;color:var(--gold);font-weight:800;">₹${Number(r.price).toLocaleString("en-IN")}</span></button>`;}).join("")}
      </div>
    </div>`;
  document.getElementById("nw-product-modal").classList.add("open");
  rememberViewed(p.id);
  setProductUrl(p.id, p.name);
  modalImages = [...new Set((c.images || []).filter(Boolean))].map(nwImg); modalImgIdx = 0;
  clearInterval(modalFlipTimer);
}
let modalImages = [], modalImgIdx = 0, modalFlipTimer = null;
function flipModalImage(){
  if (modalImages.length<2) return;
  modalImgIdx = (modalImgIdx + 1) % modalImages.length;
  const img = document.getElementById("nw-modal-img"), lbl = document.getElementById("nw-flip-label");
  if (!img) { clearInterval(modalFlipTimer); return; }
  img.classList.remove("nw-flipping"); void img.offsetWidth; img.classList.add("nw-flipping");
  setTimeout(() => { img.src = modalImages[modalImgIdx]; }, 180);
  if (lbl) lbl.textContent = (modalImgIdx === 0 ? "Back view" : "Front view") + " • Tap to flip 🔄";
}
function closeProduct(){lastViewedId="";clearInterval(modalFlipTimer);document.getElementById("nw-product-modal").classList.remove("open");setProductUrl(null);}


/* TRIVÉ Wardrobe — complete looks */
function findLookProduct(sub, cat){
  const buyable = p => !(p.tag || "").toLowerCase().includes("coming soon");
  return PRODUCTS.find(p => buyable(p) && p.name.toLowerCase().includes(sub.toLowerCase()))
      || PRODUCTS.find(p => buyable(p) && (p.category || "").toLowerCase() === cat);
}
function renderWardrobe(){
  const el = document.getElementById("root-wardrobe");
  if (!el || typeof PRODUCTS === "undefined") return;
  const looks = [
    { name: "Winter Beast Look", line: "A heavy hoodie with wide-leg comfort — full winter mode. 🖤",
      items: [findLookProduct("Karan Arjun", "hoodie"), findLookProduct("Wide-Leg Sweatpants", "lower")] },
    { name: "Street Clean Look", line: "Zip hoodie over a tee with joggers — a clean everyday street fit, no thinking required.",
      items: [findLookProduct("S-Crest Archive", "zip-hoodie"), findLookProduct("Millionaire In Progress", "t-shirt"), findLookProduct("Signature Cuffed Joggers", "lower")] },
    { name: "Night Ride Look", line: "A varsity jacket with a heavy tee — made for night rides and rooftops. 🏍️",
      items: [findLookProduct("Skull Archive", "jacket"), findLookProduct("Child of God", "t-shirt")] }
  ].map(l => ({ ...l, items: l.items.filter(Boolean) })).filter(l => l.items.length >= 2);
  if (!looks.length) { el.innerHTML = ""; return; }
  const cards = looks.map(look => {
    const total = look.items.reduce((s, p) => s + Number(p.price), 0);
    const ids = look.items.map(p => p.id).join(",");
    const thumbs = look.items.map(p => {
      const img = (p.colors && p.colors[0] && p.colors[0].images && p.colors[0].images[0]) || "";
      const img2=(p.colors && p.colors[0] && p.colors[0].images && p.colors[0].images[1]) || img;
      return `<button type="button" class="nw-look-item" onclick="openProduct('${p.id}')" title="${escHtml(p.name)}" style="background:none;border:none;font:inherit;color:inherit;"><img src="${nwImg(img)}" alt="${escHtml(p.name)} — TRIVÉ streetwear" width="800" height="1000" loading="lazy" decoding="async" onerror="this.style.display='none'" /><span class="nw-look-item-name">${escHtml(p.name)}</span><span class="nw-look-item-price">₹${Number(p.price).toLocaleString("en-IN")}</span></button>`;
    }).join('<span class="nw-look-plus">+</span>');
    const badge = total >= 2500 ? `<div class="nw-look-badge">🎉 Get ₹300 off with FIRST50 — apply the code at checkout</div>` : "";
    const waText = encodeURIComponent(`Hi TRIVÉ! I would like to order this complete look: ${look.name}\n` + look.items.map(p => `- ${p.name} — ₹${p.price}`).join("\n") + `\nTotal: ₹${total}\nI will share my size.`);
    return `<article class="nw-look-card">
      <h3>${look.name}</h3>
      <p class="nw-look-line">${look.line}</p>
      <div class="nw-look-items">${thumbs}</div>
      ${badge}
      <div class="nw-look-total"><span>Complete look</span><strong>₹${total.toLocaleString("en-IN")}</strong></div>
      <p class="nw-look-note">Size L is added by default. To change size, remove the piece from the bag and add it again in your size, or tell us on WhatsApp. COD available.</p>
      <button type="button" class="nw-add" onclick="addLook('${ids}')">🛍 Add Full Look to Bag</button>
      <a class="nw-wa-btn" href="https://wa.me/919202142350?text=${waText}" target="_blank" rel="noopener noreferrer">💬 Order This Look on WhatsApp</a>
    </article>`;
  }).join("");
  el.innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;">COMPLETE LOOKS • ONE CLICK</span><h2 data-i18n="hWardrobe">TRIVÉ WARDROBE</h2></div><span style="font-size:13px;color:var(--ink-muted);" data-i18n="wardrobeSub">The complete look in one click.</span></div><div class="nw-wardrobe-grid">${cards}</div></div>`;
}
function addLook(idsCsv){
  if (window.triveTrack) { const ps = String(idsCsv).split(",").map(id => PRODUCTS.find(x => x.id === id)).filter(Boolean); if (ps.length) triveTrack("AddToCart", { value: ps.reduce((s,p)=>s+Number(p.price),0), ids: ps.map(p=>p.id), items: ps.map(p=>({ id: p.id, name: p.name, price: p.price, quantity: 1 })), name: ps.map(p=>p.name).join(" + "), numItems: ps.length }); }
  String(idsCsv).split(",").forEach(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const c = (p.colors && p.colors[0]) || { name: "Standard", images: [""] };
    const sz = sizeIdx[id] || "L";
    const found = nwBag.find(i => i.id === p.id && i.color === c.name && i.size === sz);
    if (found) found.quantity = Math.min(10, found.quantity + 1);
    else nwBag.push({ id: p.id, sku: p.sku, name: p.name, price: p.price, color: c.name, size: sz, image: nwImg(c.images[0]), quantity: 1 });
  });
  saveBag(); openBag();
}



/* ===== Sales batch: Heroes, Wishlist, Bag nudge, Hindi toggle ===== */
function renderHeroes(){
  const el = document.getElementById("root-heroes");
  if (!el || typeof PRODUCTS === "undefined") return;
  const buyable = p => !(p.tag || "").toLowerCase().includes("coming soon");
  const pick = sub => PRODUCTS.find(p => buyable(p) && p.name.toLowerCase().includes(sub.toLowerCase()));
  const wanted = ["Karan Arjun","Wabi Sabi","Break The Pattern","S-Crest Archive","Skull Archive","You Might Be Drunk","Millionaire In Progress","Child of God","Mohmaya","Wide-Leg Sweatpants","Signature Cuffed Joggers","Now Playing"];
  const heroes = wanted.map(pick).filter(Boolean).filter((p,i,a)=>a.indexOf(p)===i).slice(0,12);
  if (!heroes.length) { el.innerHTML = ""; return; }
  el.innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span style="font-size:11px;font-weight:700;letter-spacing:.14em;color:var(--gold);text-transform:uppercase;" data-i18n="heroesEyebrow">START HERE • DROP 01</span><h2 data-i18n="hHeroes">HERO PIECES</h2></div><span style="font-size:13px;color:var(--ink-muted);" data-i18n="heroesSub">Our signature pieces — start here instead of scrolling the full archive.</span></div><div class="nw-grid" id="nw-hero-grid">${heroes.map(p=>buildCard(p,true)).join("")}</div></div>`;
  applyLang(localStorage.getItem("trive_lang") || "en", true);
}
function getWishlist(){ try { const w=JSON.parse(localStorage.getItem("trive_wishlist") || "[]"); return Array.isArray(w)?w.filter(x=>typeof x==="string"):[]; } catch(e){ return []; } }
function saveWishlist(w){ localStorage.setItem("trive_wishlist", JSON.stringify(w)); updateWishCount(); }
function updateWishCount(){ const el=document.getElementById("nw-wish-count"); if(el) el.textContent=getWishlist().length; }
function toggleWish(id, ev){
  if (ev) { ev.preventDefault(); ev.stopPropagation(); }
  let w = getWishlist();
  w = w.includes(id) ? w.filter(x=>x!==id) : [...w, id];
  saveWishlist(w); renderCatalogs();
  const m=document.getElementById("nw-wish-modal");
  if (m && m.classList.contains("open")) renderWishlist();
}
function openWishlist(){ renderWishlist(); document.getElementById("nw-wish-modal").classList.add("open"); }
function closeWishlist(){ document.getElementById("nw-wish-modal").classList.remove("open"); }
function renderWishlist(){
  const list=document.getElementById("nw-wish-list"), wa=document.getElementById("nw-wish-wa");
  const items=getWishlist().map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  if (!items.length){
    list.innerHTML=`<p style="color:var(--ink-muted);font-size:14px;">${nwIsHi()?"आपकी पसंदीदा सूची खाली है — किसी भी उत्पाद पर 🤍 दबाकर उसे यहाँ सहेजें।":"Your wishlist is empty — tap 🤍 on any product to save it here."}</p>`;
    if (wa) wa.style.display="none";
    return;
  }
  if (wa) wa.style.display="";
  list.innerHTML=items.map(p=>{
    const img=(p.colors&&p.colors[0]&&p.colors[0].images&&p.colors[0].images[0])||"";
    return `<div style="display:flex;gap:12px;align-items:center;background:var(--bg-card);padding:10px;border-radius:12px;"><img src="${nwImg(img)}" alt="${escHtml(p.name)}" style="width:54px;height:68px;object-fit:cover;border-radius:8px;" onerror="this.style.display='none'"  decoding="async" /><div style="flex:1;"><strong style="font-size:13px;">${escHtml(p.name)}</strong><div style="font-size:13px;color:var(--ink-muted);">₹${Number(p.price).toLocaleString("en-IN")} • ${nwIsHi()?"COD उपलब्ध":"COD available"}</div></div><div style="display:flex;flex-direction:column;gap:6px;"><button type="button" class="nw-btn" style="padding:7px 12px;" onclick="addProd('${p.id}');closeWishlist();" ${(p.tag||"").toLowerCase().includes("coming soon")?"disabled":""}>${(p.tag||"").toLowerCase().includes("coming soon")?(nwIsHi()?"जल्द आ रहा है":"Coming Soon"):(nwIsHi()?"बैग में जोड़ें":"Add to Bag")}</button><button type="button" class="nw-btn ghost" style="padding:7px 12px;" onclick="toggleWish('${p.id}',event)">${nwIsHi()?"हटाएँ":"Remove"} ✕</button></div></div>`;
  }).join("");
  const orderable=items.filter(p=>!(p.tag||"").toLowerCase().includes("coming soon")); const total=orderable.reduce((s,p)=>s+Number(p.price),0);
  const txt=encodeURIComponent("Hi TRIVÉ! Here is my wishlist:\n"+orderable.map(p=>`- ${p.name} — ₹${p.price}`).join("\n")+`\nTotal: ₹${total}\nI would like to order these. I will share my size.`);
  if (wa){wa.style.display=orderable.length?"":"none";wa.href=`https://wa.me/919202142350?text=${txt}`;}
}
function bagWaHref(){
  const lines=nwBag.map(i=>`- ${i.name} (${i.color} / ${i.size}) x${i.quantity||1} — ₹${i.price*(i.quantity||1)}`);
  const total=nwBag.reduce((s,i)=>s+i.price*(i.quantity||1),0);
  return "https://wa.me/919202142350?text="+encodeURIComponent("Hi TRIVÉ! Here is my bag. I would like to complete my order:\n"+lines.join("\n")+`\nTotal: ₹${total}`);
}
function showBagNudge(){
  if (!nwBag.length || sessionStorage.getItem("trive_bag_nudge")) return;
  const el=document.getElementById("nw-bag-nudge"); if(!el) return;
  const wa=document.getElementById("nw-nudge-wa"); if(wa) wa.href=bagWaHref();
  el.style.display="block";
  sessionStorage.setItem("trive_bag_nudge","1");
}
function dismissBagNudge(){ const el=document.getElementById("nw-bag-nudge"); if(el) el.style.display="none"; sessionStorage.setItem("trive_bag_nudge","1"); }
function initBagNudge(){
  setTimeout(showBagNudge, 25000);
  document.addEventListener("visibilitychange", ()=>{ if (!document.hidden) setTimeout(showBagNudge, 1500); });
}
const NW_I18N = {
  ticker:["DROP 01 LIVE // BORN TO RULE • FIRST50 = ₹300 OFF ON ₹2,500+ • UPI ₹0 FEE • COD +₹149","ड्रॉप 01 लाइव है // FIRST50 = ₹2,500+ पर ₹300 की छूट • UPI ₹0 शुल्क • COD +₹149"],
  navWardrobe:["Wardrobe","वार्डरोब"], navHeroes:["Hero Pieces","हीरो पीस"], navHoodies:["Hoodies","हुडी"],
  navZip:["Zip Hoodies","ज़िप हुडी"], navJackets:["Jackets","जैकेट"], navTees:["Tees & Sweatshirts","टी-शर्ट"],
  navShirts:["Shirts","शर्ट"], navLower:["Lowerwear","लोअरवियर"], navCustom:["Custom Atelier","कस्टम"],
  navReviews:["Reviews","रिव्यू"], navStory:["Our Story","हमारी कहानी"], track:["Track AWB","ऑर्डर ट्रैक करें"],
  bag:["Bag","बैग"], shopNow:["🛍 Shop Now","🛍 अभी खरीदें"], waOrder:["💬 WhatsApp Order","💬 व्हाट्सएप पर ऑर्डर करें"],
  trustCod:["✓ COD Available","✓ COD उपलब्ध है"], trustExchange:["✓ 7-Day Size Exchange","✓ 7 दिनों में साइज़ एक्सचेंज"],
  trustDelivery:["✓ Pan-India Delivery 5–7 Business Days After Dispatch","✓ डिस्पैच के बाद पूरे भारत में डिलीवरी 5–7 कार्यदिवस"], trustUpi:["✓ UPI Prepaid ₹0 Fee","✓ UPI प्रीपेड ₹0 शुल्क"],
  dmOrder:["📩 DM 'TRIVE' to order","📩 ऑर्डर के लिए DM में 'TRIVE' भेजें"],
  hHeroes:["HERO PIECES","हीरो पीस"], heroesSub:["Our signature pieces — start here instead of scrolling the full archive.","हमारे खास पीस — पूरा संग्रह छानने के बजाय यहाँ से शुरू करें।"],
  hWardrobe:["TRIVÉ WARDROBE","TRIVÉ वार्डरोब"], wardrobeSub:["The complete look in one click.","एक क्लिक में पूरा लुक।"],
  hHoodies:["HEAVYWEIGHT HOODIES","हेवीवेट हुडी"], hZip:["ZIPPED-UP HOODIES","ज़िप हुडी"], hJackets:["JACKETS","जैकेट"],
  hTees:["T-SHIRTS & SWEATSHIRTS","टी-शर्ट और स्वेटशर्ट"], hShirts:["SHIRTS","शर्ट"], hLower:["LOWERWEAR","लोअरवियर"],
  hCustom:["TRIVÉ CUSTOM ATELIER","TRIVÉ कस्टम"], hReviews:["CUSTOMER LOVE ❤️","ग्राहकों का प्यार ❤️"],
  reviewsEyebrow:["Community","समुदाय"], reviewsSub:["Real deliveries, real customers — faces hidden for privacy.","असली डिलीवरी, असली ग्राहक — गोपनीयता के लिए चेहरे छिपाए गए हैं।"],
  addReviewTitle:["Wore it? Loved it? Add your review.","पहना? पसंद आया? अपना रिव्यू जोड़ें।"], addReviewNote:["Send your photo and a few honest words. Photo reviews may be featured here — with your face hidden if you wish.","अपनी फोटो और कुछ सच्चे शब्द भेजें। फोटो रिव्यू यहाँ दिखाए जा सकते हैं — चाहें तो आपका चेहरा छिपाकर।"],
  addReviewBtn:["Add Your Review on WhatsApp","व्हाट्सएप पर अपना रिव्यू जोड़ें"], addReviewEmail:["Review by Email","ईमेल से रिव्यू भेजें"],
  hFaq:["FREQUENT QUESTIONS","आम सवाल"], wishlist:["🤍 WISHLIST","🤍 पसंदीदा"],
  navComingSoon:["Coming Soon","जल्द आ रहा है"], hComingSoon:["COMING SOON","जल्द आ रहा है"],
  comingSoonEyebrow:["The Next Archive","अगला संग्रह"], comingSoonSub:["Drop 03 is in the works. Preview what is arriving next.","ड्रॉप 03 तैयार हो रहा है। आगे आने वाला संग्रह देखें।"],
  navDrop01:["Drop 01","ड्रॉप 01"], navDrop02:["Drop 02","ड्रॉप 02"],
  drop01Eyebrow:["Drop 01 • Live Now","ड्रॉप 01 • अभी लाइव है"], hDrop01:["THE FIRST ARCHIVE","पहला संग्रह"],
  drop01Sub:["Our launched collection — heavyweight hoodies, zip-ups, jackets, tees and lowerwear, designed back-artwork first. Everything below is live and ready to order.","हमारा लॉन्च किया गया संग्रह — हेवीवेट हुडी, ज़िप, जैकेट, टी-शर्ट और लोअरवियर। नीचे सब कुछ लाइव है और ऑर्डर के लिए तैयार है।"],
  drop02Eyebrow:["Drop 02 • The Interactive Edit","ड्रॉप 02 • इंटरैक्टिव एडिट"], hDrop02:["DROP 02","ड्रॉप 02"],
  drop02Sub:["The same live Drop 01 pieces, presented interactively — not a separate launch. Switch categories, flip every piece front to back, and build your look. Drop 03 below is the upcoming collection.","वही लाइव ड्रॉप 01 पीस, इंटरैक्टिव तरीके से — यह कोई अलग लॉन्च नहीं है। श्रेणी बदलें, हर पीस को आगे-पीछे पलटें और अपना लुक बनाएँ। नीचे ड्रॉप 03 आने वाला संग्रह है।"],
  chipAll:["All","सभी"], chipHoodie:["Hoodies","हुडी"], chipZip:["Zip","ज़िप"], chipJacket:["Jackets","जैकेट"], chipTee:["Tees","टी-शर्ट"], chipLower:["Lowerwear","लोअरवियर"], popular:["Popular:","लोकप्रिय:"],
  trustPhotos:["✓ Real Customer Photos","✓ असली ग्राहक फोटो"],
storyEyebrow:["Our Story","हमारी कहानी"], storyTitle:["Born to Rule","राज करने के लिए जन्मे"],
  storyIntro:["Every kingdom begins with a single step. Ours began in Bhopal, with a simple belief — the clothes you wear should carry your story before you say a word. That is why every TRIVÉ piece is designed back-first: the artwork speaks when you walk away, and the world remembers you long after you have passed.","हर साम्राज्य की शुरुआत एक कदम से होती है। हमारी शुरुआत भोपाल से हुई, एक सरल विश्वास के साथ — आपके कपड़े आपकी कहानी कहें, इससे पहले कि आप कुछ कहें। इसीलिए हर TRIVÉ पीस पीछे की कलाकृति से शुरू होता है: जब आप आगे बढ़ते हैं, कलाकृति बोलती है, और दुनिया आपको लंबे समय तक याद रखती है।"],
  storyHeritageEyebrow:["The Heritage","विरासत"], storyHeritageTitle:["Roots Carved in Stone","पत्थर में तराशी जड़ें"],
  storyHeritageBody:["Our artwork draws from India's stepwells, arches and temple stone — places built by hand, meant to last for centuries. We carry that patience into streetwear. A TRIVÉ hoodie is not fast fashion; it is a small piece of heritage you can wear every day.","हमारी कलाकृति भारत की बावड़ियों, मेहराबों और मंदिरों के पत्थर से प्रेरित है — हाथों से बने स्थान, जो सदियों तक टिकने के लिए बने थे। वही धैर्य हम स्ट्रीटवियर में लाते हैं। TRIVÉ हुडी फास्ट फैशन नहीं है; यह विरासत का एक छोटा हिस्सा है जिसे आप हर दिन पहन सकते हैं।"],
  storyCraftEyebrow:["The Craft","शिल्प"], storyCraftTitle:["Heavyweight, Honestly Made","हेवीवेट, ईमानदारी से बनाया"],
  storyCraftBody:["Heavyweight French Terry on our core hoodies, with the GSM stated on each product card where available. Boxy, oversized silhouettes. Focused drops instead of endless stock. We price honestly, dispatch in 24–48 business hours, and stand behind every order with cash on delivery and a 7-day size exchange — because trust is the real luxury.","हमारी मुख्य हुडी में हेवीवेट फ्रेंच टेरी है, और जहाँ उपलब्ध है वहाँ हर उत्पाद कार्ड पर GSM लिखा है। बॉक्सी, ओवरसाइज़्ड फिट। अंतहीन स्टॉक की जगह केंद्रित ड्रॉप। हम ईमानदार कीमत रखते हैं, 24–48 व्यावसायिक घंटों में डिस्पैच करते हैं, और कैश ऑन डिलीवरी व 7-दिन साइज़ एक्सचेंज के साथ हर ऑर्डर के पीछे खड़े हैं — क्योंकि असली विलासिता भरोसा है।"],
  storyCh1Title:["01 • The Dream","01 • सपना"], storyCh1Body:["A small idea from Bhopal: Indian heritage deserves a place on the streets of the world.","भोपाल से एक छोटा विचार: भारतीय विरासत को दुनिया की सड़कों पर जगह मिलनी चाहिए।"],
  storyCh2Title:["02 • Drop 01","02 • ड्रॉप 01"], storyCh2Body:["On 1 December, our first archive went live — heavyweight hoodies, zip-ups, jackets and tees, each one back-artwork first.","1 दिसंबर को हमारा पहला संग्रह लाइव हुआ — हेवीवेट हुडी, ज़िप-अप, जैकेट और टी-शर्ट, हर एक पीछे की कलाकृति के साथ।"],
  storyCh3Title:["03 • The Family","03 • परिवार"], storyCh3Body:["Every customer who wears TRIVÉ becomes part of the story. Your photos and words live in our lookbook.","TRIVÉ पहनने वाला हर ग्राहक कहानी का हिस्सा बन जाता है। आपकी फोटो और शब्द हमारे लुकबुक में रहते हैं।"],
  storyCh4Title:["04 • The Road Ahead","04 • आगे की राह"], storyCh4Body:["New drops, new artwork, same promise — craft over noise, quality over quantity, always.","नए ड्रॉप, नई कलाकृति, वही वादा — शोर से ऊपर शिल्प, मात्रा से ऊपर गुणवत्ता, हमेशा।"],
  storyCtaLine:["Wear the heritage. Carry the story. Join Drop 01.","विरासत पहनें। कहानी साथ ले चलें। ड्रॉप 01 से जुड़ें।"],
  storyCtaBtn:["Shop Hero Pieces","हीरो पीस खरीदें"],

  step1:["Place your order","अपना ऑर्डर करें"], step2:["We confirm on WhatsApp","हम व्हाट्सएप पर पुष्टि करते हैं"],
  step3:["Dispatch in 24–48 business hours","24–48 व्यावसायिक घंटों में डिस्पैच"], step4:["Delivery 5–7 business days after dispatch","डिस्पैच के बाद 5–7 कार्यदिवस में डिलीवरी"],
  step5:["Pay by COD or UPI","COD या UPI से भुगतान करें"],
  payHonesty:["Honest payment note: UPI prepaid is confirmed with your 12-digit UTR, and every order is confirmed with you on WhatsApp before dispatch. A PayU payment-link option is also available on the payment page — please confirm your order total on WhatsApp before using it. Prefer zero risk? Choose Cash on Delivery and pay when your order arrives.","ईमानदार भुगतान जानकारी: UPI प्रीपेड की पुष्टि आपके 12 अंकों के UTR से होती है, और हर ऑर्डर डिस्पैच से पहले व्हाट्सएप पर आपसे पुष्ट किया जाता है। भुगतान पृष्ठ पर PayU भुगतान-लिंक का विकल्प भी है — उपयोग से पहले कृपया व्हाट्सएप पर अपने ऑर्डर की कुल राशि पुष्ट करें। बिल्कुल जोखिम नहीं चाहिए? कैश ऑन डिलीवरी चुनें और ऑर्डर पहुँचने पर भुगतान करें।"],
  bannerBar:["DROP 01 // ARCHIVAL HEAVYWEAR","ड्रॉप 01 // आर्काइवल हेवीवियर"],
  lookEyebrow:["On the Street","सड़क पर"], hLookbook:["THE LOOKBOOK","लुकबुक"], lookSub:["Drop 01 looks, fits and artwork details.","ड्रॉप 01 के लुक, फ़िट और कलाकृति की जानकारी।"],
  customEyebrow:["1-OF-1 BESPOKE • UPI PREPAID ONLY","एकमात्र आपके लिए • केवल UPI प्रीपेड"], customSub:["Your words, printed on heavyweight fabric.","आपके शब्द, हेवीवेट कपड़े पर छपे हुए।"],
  custGarment:["Garment","परिधान"], custText:["Your text (up to 26 characters)","आपका पाठ (अधिकतम 26 अक्षर)"],
  custInk:["Ink colour","स्याही का रंग"], custSize:["Size","साइज़"],
  custHoodieOpt:["Heavyweight Custom Hoodie — ₹1,599","हेवीवेट कस्टम हुडी — ₹1,599"], custTeeOpt:["Oversized Custom Tee — ₹1,299","ओवरसाइज़्ड कस्टम टी-शर्ट — ₹1,299"],
  inkGold:["Antique Gold","एंटीक गोल्ड"], inkCharcoal:["Charcoal Black","चारकोल ब्लैक"], inkIvory:["Bone Ivory","बोन आइवरी"],
  addCustom:["+ Add Custom Piece (UPI Prepaid)","+ कस्टम पीस जोड़ें (UPI प्रीपेड)"],
  footTag1:["Born to Rule • Archival Streetwear from Bhopal, India.","राज करने के लिए जन्मे • भोपाल, भारत से आर्काइवल स्ट्रीटवियर।"],
  footTag2:["Heavyweight hoodies, oversized fits and back-first artwork.","हेवीवेट हुडी, ओवरसाइज़्ड फ़िट और पीछे की कलाकृति पहले।"],
  footShop:["Shop","खरीदें"], footAbout:["About","हमारे बारे में"], footPolicies:["Policies & Contact","नीतियाँ और संपर्क"],
  footWardrobe:["Wardrobe Looks","वार्डरोब लुक"], footVision:["Our Vision","हमारी दृष्टि"], footContact:["Contact","संपर्क"],
  polShipping:["Shipping Policy","शिपिंग नीति"], polReturns:["Return and Refund Policy","वापसी और धनवापसी नीति"],
  polTerms:["Terms of Service","सेवा की शर्तें"], polPrivacy:["Privacy Policy","गोपनीयता नीति"], polDisclaimer:["Disclaimer","अस्वीकरण"],
  footRights:["All rights reserved.","सर्वाधिकार सुरक्षित।"], footDrop:["Drop 01 • Born to Rule","ड्रॉप 01 • राज करने के लिए जन्मे"],
  yourBag:["YOUR BAG","आपका बैग"], payUpiBtn:["UPI Prepaid (₹0)","UPI प्रीपेड (₹0)"], payCodBtn:["COD (+₹149)","COD (+₹149 शुल्क)"],
  trackTitle:["TRACK AWB","AWB ट्रैक करें"], trackBtn:["Track","ट्रैक करें"],
  trackNote:["Tracking opens courierupdates.com, an external courier-tracking site, with your AWB number. Prefer not to use it? Message us on WhatsApp with your order ID and we will check for you.","ट्रैकिंग आपके AWB नंबर के साथ courierupdates.com, एक बाहरी कूरियर-ट्रैकिंग साइट, खोलती है। उपयोग नहीं करना चाहते? अपने ऑर्डर ID के साथ हमें व्हाट्सएप पर संदेश भेजें, हम आपके लिए जाँच लेंगे।"],
  prodDetails:["PRODUCT DETAILS","उत्पाद विवरण"], wishSend:["💬 Send wishlist on WhatsApp","💬 व्हाट्सएप पर पसंदीदा भेजें"],
  nudgeTitle:["You left something in your bag 🛍","आपने बैग में कुछ छोड़ा है 🛍"],
  nudgeBody:["Complete your order — COD is available, and FIRST50 gives ₹300 off on orders of ₹2,500+.","अपना ऑर्डर पूरा करें — COD उपलब्ध है, और FIRST50 से ₹2,500+ के ऑर्डर पर ₹300 की छूट मिलती है।"],
  nudgeCheckout:["Checkout →","चेकआउट →"],
  heroesEyebrow:["START HERE • DROP 01","यहाँ से शुरू करें • ड्रॉप 01"],
  searchPh:["Search products… e.g. Karan Arjun, Wabi Sabi","उत्पाद खोजें… जैसे Karan Arjun, Wabi Sabi"]
};

function renderFaq(){
  const el=document.getElementById("root-faq"); if(!el) return;
  const hi=localStorage.getItem("trive_lang")==="hi";
  const list=(hi&&NW_DATA.faqsHi)?NW_DATA.faqsHi:NW_DATA.faqs;
  el.innerHTML = `<div class="nw-sec"><div class="nw-sec-head"><div><span class="nw-eyebrow">${hi?"मदद":"Help"}</span><h2 data-i18n="hFaq">${hi?"आम सवाल":"FREQUENT QUESTIONS"}</h2></div><span class="nw-sec-sub">${hi?"डिलीवरी, COD, एक्सचेंज और ऑफ़र — सभी जवाब।":"Delivery, COD, exchange and offers — answered."}</span></div><div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:10px 22px;">${list.map((f,i)=>`<div class="nw-faq-item ${i===0?"open":""}"><button type="button" class="nw-faq-q" aria-expanded="${i===0}" aria-controls="nw-faq-a-${i}" onclick="const o=this.parentElement.classList.toggle('open');this.setAttribute('aria-expanded',String(o));"><span>${f.q}</span><span aria-hidden="true">+</span></button><div class="nw-faq-a" id="nw-faq-a-${i}">${f.a}</div></div>`).join("")}</div></div>`;
}
function applyLang(lang, silent){
  const idx = lang === "hi" ? 1 : 0;
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const v=NW_I18N[el.dataset.i18n]; if(v) el.textContent=v[idx]; });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{ const v=NW_I18N[el.dataset.i18nPh]; if(v) el.placeholder=v[idx]; });
  const btn=document.getElementById("nw-lang-btn");
  if (btn) btn.textContent = lang === "hi" ? "EN / हिंदी" : "हिंदी / EN";
  if (!silent) localStorage.setItem("trive_lang", lang);
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  renderFaq();
  const cb=document.getElementById("nw-coming-btn"), cw=document.getElementById("nw-coming-wrap");
  if(cb&&cw) cb.textContent = cw.hidden ? (lang==="hi" ? "आने वाला संग्रह देखें" : "See What's Coming") : (lang==="hi" ? "छिपाएँ" : "Hide");
  if(!silent && typeof PRODUCTS!=="undefined"){ renderCatalogs(); renderDrop02(); renderComingSoon(); renderBag(); renderWishlist(); if(document.getElementById("cust-garment")) updateCustomPreview(); }
}
function toggleLang(){
  const cur = localStorage.getItem("trive_lang") || "en";
  applyLang(cur === "hi" ? "en" : "hi");
}



function initBannerVideo(){
  const v=document.getElementById("nw-banner-video"); if(!v) return;
  const load=()=>{ if(v.dataset.loaded||window.matchMedia("(prefers-reduced-motion: reduce)").matches||(navigator.connection&&(navigator.connection.saveData||/slow-2g|2g/.test(navigator.connection.effectiveType||"")))) return; v.dataset.loaded="1";
    const s=document.createElement("script"); s.src="assets/Main/story-video.js";
    s.onload=()=>{ v.src=window.TRIVE_STORY_VIDEO; if(!document.hidden)v.play().catch(()=>{}); document.addEventListener("visibilitychange",()=>{if(document.hidden)v.pause();else v.play().catch(()=>{});}); };
    document.head.appendChild(s); };
  const idle=()=>{ if("requestIdleCallback" in window) requestIdleCallback(load,{timeout:4000}); else setTimeout(load,2500); };
  if("IntersectionObserver" in window){ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); idle(); } },{rootMargin:"200px"}); io.observe(v); } else idle();
}

/* ===== Drop 02 — interactive edit ===== */
let drop02Tab = "hoodie", drop02Front = false;
function drop02Buyable(){ return PRODUCTS.filter(p => !(p.tag || "").toLowerCase().includes("coming soon")); }
function drop02Card(p){
  const c = (p.colors && p.colors[0]) || { name: "Standard", images: [""] };
  const back = c.images[0] || "", front = c.images[1] || back;
  const img = drop02Front ? front : back;
  const wa = "https://wa.me/919202142350?text=" + encodeURIComponent(`Hi TRIVÉ! I would like to order this: ${p.name} — ₹${p.price}, Size L, Colour ${c.name}`);
  return `<article class="nw-d2-card">
    <button type="button" class="nw-d2-img" onclick="openProduct('${p.id}')" title="View ${escHtml(p.name)}" aria-label="View ${escHtml(p.name)}" style="width:100%;border:none;padding:0;display:block;">
      <span class="nw-tag">${nwIsHi()?"ड्रॉप 02 एडिट":"Drop 02 Edit"}</span>
      <img src="${nwImg(img)}" alt="${escHtml(p.name)} — TRIVÉ streetwear" width="800" height="1000" loading="lazy" decoding="async" class="nw-d2-photo" onerror="this.classList.add('loaded')" />
      <span class="nw-d2-side">${front===back?(nwIsHi()?"उत्पाद दृश्य":"Product view"):(drop02Front ? (nwIsHi()?"सामने का दृश्य":"Front view") : (nwIsHi()?"पीछे की कलाकृति":"Back artwork"))}</span>
    </button>
    <div class="nw-d2-body">
      <button type="button" onclick="openProduct('${p.id}')" style="background:none;border:none;padding:0;font:inherit;font-weight:700;color:inherit;text-align:left;cursor:pointer;">${escHtml(p.name)}</button>
      <div class="nw-d2-price">₹${Number(p.price).toLocaleString("en-IN")}</div>
      <button type="button" class="nw-add" onclick="addProd('${p.id}')">+ ${nwIsHi()?"बैग में जोड़ें":"Add to Bag"} (L)</button>
      <a class="nw-wa-btn" href="${wa}" target="_blank" rel="noopener noreferrer">💬 ${nwIsHi()?"व्हाट्सएप पर ऑर्डर करें":"Order on WhatsApp"}</a>
    </div>
  </article>`;
}
function renderDrop02(){
  const grid = document.getElementById("nw-d2-grid");
  if (!grid || typeof PRODUCTS === "undefined") return;
  if (drop02Tab === "looks") {
    const looks = [
      { name: "Winter Beast Look", items: [findLookProduct("Karan Arjun", "hoodie"), findLookProduct("Wide-Leg Sweatpants", "lower")] },
      { name: "Street Clean Look", items: [findLookProduct("S-Crest Archive", "zip-hoodie"), findLookProduct("Millionaire In Progress", "t-shirt"), findLookProduct("Signature Cuffed Joggers", "lower")] },
      { name: "Night Ride Look", items: [findLookProduct("Skull Archive", "jacket"), findLookProduct("Child of God", "t-shirt")] }
    ].map(l => ({ ...l, items: l.items.filter(Boolean) })).filter(l => l.items.length >= 2);
    grid.innerHTML = looks.map(look => {
      const total = look.items.reduce((s, p) => s + Number(p.price), 0);
      const ids = look.items.map(p => p.id).join(",");
      const thumbs = look.items.map(p => {
        const c = (p.colors && p.colors[0]) || { images: [""] };
        const img = drop02Front ? (c.images[1] || c.images[0] || "") : (c.images[0] || "");
        return `<button type="button" class="nw-d2-look-item" onclick="openProduct('${p.id}')" style="background:none;border:none;font:inherit;color:inherit;"><img src="${nwImg(img)}" alt="${escHtml(p.name)} — TRIVÉ streetwear" width="800" height="1000" loading="lazy" class="nw-d2-photo" onerror="this.style.display='none'"  decoding="async" /><span>${escHtml(p.name)}</span><span>₹${Number(p.price).toLocaleString("en-IN")}</span></button>`;
      }).join('<span class="nw-look-plus">+</span>');
      return `<article class="nw-d2-card nw-d2-look"><div class="nw-d2-body"><strong>${look.name}</strong><div class="nw-d2-look-items">${thumbs}</div>${total >= 2500 ? `<div class="nw-look-badge">🎉 Get ₹300 off with FIRST50 at checkout</div>` : ""}<div class="nw-d2-price">Complete look — ₹${total.toLocaleString("en-IN")}</div><button type="button" class="nw-add" onclick="addLook('${ids}')">🛍 Add Full Look to Bag</button></div></article>`;
    }).join("");
  } else {
    const wanted = { "hoodie": ["Karan Arjun","Wabi Sabi","Break The Pattern","Who Cares"], "zip-hoodie": ["S-Crest Archive","Vodka Archive","Minimalist Office"], "jacket": ["Skull Archive","You Might Be Drunk"], "t-shirt": ["Millionaire In Progress","Child of God","Mohmaya","Spiritual Gangster"] }[drop02Tab] || [];
    const buyable = drop02Buyable();
    let picks = wanted.map(s => buyable.find(p => p.name.toLowerCase().includes(s.toLowerCase()))).filter(Boolean);
    if (picks.length < 4) picks = picks.concat(buyable.filter(p => (p.category || "").toLowerCase() === drop02Tab && !picks.includes(p))).slice(0, 4);
    grid.innerHTML = picks.slice(0, 4).map(drop02Card).join("");
  }
  initDrop02Builder();
}
function setDrop02Tab(tab, btn){
  drop02Tab = tab;
  document.querySelectorAll(".nw-d2-tab").forEach(b => {b.classList.toggle("active", b === btn);b.setAttribute("aria-selected",String(b===btn));});
  renderDrop02();
}
function toggleDrop02Flip(){
  drop02Front = !drop02Front;
  const btn = document.getElementById("nw-d2-flip");
  if (btn) btn.textContent = drop02Front ? "View: Front 🔄" : "View: Back Artwork 🔄";
  renderDrop02();
  document.querySelectorAll("#nw-d2-grid .nw-d2-photo").forEach(img => { img.classList.remove("nw-flipping"); void img.offsetWidth; img.classList.add("nw-flipping"); });
}
function initDrop02Builder(){
  const top = document.getElementById("nw-d2-top"), bottom = document.getElementById("nw-d2-bottom");
  if (!top || !bottom || top.options.length) { updateDrop02Builder(); return; }
  const buyable = drop02Buyable();
  const tops = buyable.filter(p => ["hoodie","zip-hoodie","jacket","t-shirt"].includes((p.category || "").toLowerCase())).slice(0, 24);
  const bottoms = buyable.filter(p => (p.category || "").toLowerCase() === "lower");
  top.innerHTML = tops.map(p => `<option value="${p.id}">${escHtml(p.name)} — ₹${Number(p.price).toLocaleString("en-IN")}</option>`).join("");
  bottom.innerHTML = bottoms.map(p => `<option value="${p.id}">${escHtml(p.name)} — ₹${Number(p.price).toLocaleString("en-IN")}</option>`).join("");
  updateDrop02Builder();
}
function updateDrop02Builder(){
  const top = document.getElementById("nw-d2-top"), bottom = document.getElementById("nw-d2-bottom"), out = document.getElementById("nw-d2-total");
  if (!top || !bottom || !out || !top.value || !bottom.value) return;
  const a = PRODUCTS.find(p => p.id === top.value), b = PRODUCTS.find(p => p.id === bottom.value);
  if (!a || !b) return;
  const total = Number(a.price) + Number(b.price);
  out.innerHTML = total >= 2500
    ? `Total <strong>₹${total.toLocaleString("en-IN")}</strong> — Code FIRST50 unlocks <strong>₹300 off</strong> at checkout. You pay <strong>₹${(total - 300).toLocaleString("en-IN")}</strong> plus delivery terms.`
    : `Total <strong>₹${total.toLocaleString("en-IN")}</strong> — add ₹${(2500 - total).toLocaleString("en-IN")} more to unlock ₹300 off with code FIRST50.`;
}
function addDrop02Look(){
  const top = document.getElementById("nw-d2-top"), bottom = document.getElementById("nw-d2-bottom");
  if (!top || !bottom) return;
  addLook(top.value + "," + bottom.value);
}

/* ===== Round 1: curated catalog + shareable product URLs ===== */
const expandedGrids = new Set();
function markExtras(gridId, keep){
  const grid=document.getElementById(gridId); if(!grid) return;
  [...grid.querySelectorAll(".nw-card")].forEach((c,i)=>{ c.dataset.extra = i>=keep ? "1" : ""; });
  const btn=document.getElementById(gridId==="nw-hoodie-grid"?"nw-showall-hoodie":"nw-showall-tee");
  if(btn){ const total=grid.querySelectorAll(".nw-card").length; btn.style.display = total>keep ? "" : "none";
    btn.textContent = expandedGrids.has(gridId) ? "Show fewer" : ("Show all " + total + (gridId==="nw-hoodie-grid" ? " hoodies" : " tees & sweatshirts")); }
}
function toggleShowAll(gridId, btn){
  if(expandedGrids.has(gridId)) expandedGrids.delete(gridId); else expandedGrids.add(gridId);
  markExtras(gridId, 8); applyFilters();
}
const NW_HOME_TITLE = document.title;
function setProductUrl(id, name){
  try{
    const url = new URL(window.location.href);
    if(id){ url.searchParams.set("p", id); document.title = name + " — TRIVÉ | Born to Rule"; }
    else { url.searchParams.delete("p"); document.title = NW_HOME_TITLE; }
    const canon=document.querySelector('link[rel="canonical"]'); if(canon)canon.href=url.origin+url.pathname+(id?"?p="+encodeURIComponent(id):"");
    const og=document.querySelector('meta[property="og:url"]'); if(og)og.content=canon?canon.href:url.toString();
    history.replaceState(null, "", url.toString());
  }catch(e){}
}
function shareProduct(id, btn){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const link = window.location.origin + window.location.pathname + "?p=" + encodeURIComponent(id);
  const done = () => { if(btn){ const old=btn.textContent; btn.textContent="✓ Link copied"; setTimeout(()=>btn.textContent=old,1800); } };
  if(navigator.share){ navigator.share({title:p.name+" — TRIVÉ", text:p.name+" — ₹"+Number(p.price).toLocaleString("en-IN")+" at TRIVÉ", url:link}).catch(()=>{}); }
  else if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(done).catch(()=>{ prompt("Copy this product link:", link); }); }
  else prompt("Copy this product link:", link);
}
function openProductFromUrl(){
  try{ const id=new URLSearchParams(window.location.search).get("p");
    if(id && PRODUCTS.some(x=>x.id===id)) openProduct(id); }catch(e){}
}
window.addEventListener("popstate", ()=>{
  const id=new URLSearchParams(window.location.search).get("p");
  if(id) openProduct(id); else closeProduct();
});


// Round 9 accessibility: modal focus trap, scroll lock, focus return
let nwLastFocus=null;
function nwOpenModals(){return [...document.querySelectorAll('.nw-modal-bg.open')];}
function nwSyncModalState(){
 const open=nwOpenModals();
 document.body.style.overflow=open.length?'hidden':'';
 if(open.length&&!nwLastFocus)nwLastFocus=document.activeElement;
 if(!open.length&&nwLastFocus){const el=nwLastFocus;nwLastFocus=null;if(el&&el.focus)el.focus({preventScroll:true});}
}
new MutationObserver(()=>{nwSyncModalState();const m=nwOpenModals().slice(-1)[0];if(m&&!m.contains(document.activeElement)){const f=m.querySelector('button,input,select,a[href]');if(f)f.focus({preventScroll:true});}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
document.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;const m=nwOpenModals().slice(-1)[0];if(!m)return;
 const f=[...m.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),a[href]')].filter(el=>el.offsetParent!==null);
 if(!f.length)return;const first=f[0],last=f[f.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;["nw-bag-modal","nw-policy-modal","nw-track-modal","nw-wish-modal"].forEach(id=>document.getElementById(id)?.classList.remove("open"));if(document.getElementById("nw-product-modal")?.classList.contains("open"))closeProduct();});
reconcileBag();mountShell();renderComingSoon();renderDrop02();renderLookbook();renderWardrobe();renderCatalogs();renderBag();updateWishCount();applyLang(localStorage.getItem("trive_lang") || "en");initBagNudge();initBannerVideo();openProductFromUrl();