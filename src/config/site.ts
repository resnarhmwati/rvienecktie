export const siteConfig = {
  brandName: "RVie Recrafted",
  tagline: "Dasi Y2K, Goth, Cybersigilism & Streetwear Reworked Indonesia",
  defaultTitle:
    "RVie Recrafted — Dasi Y2K, Goth, Cybersigilism, Grunge & Punk Streetwear",
  defaultDescription:
    "RVie Recrafted menjual dasi hitam Y2K, gothic, cybersigilism, grunge, dan punk DIY handmade tie (Rp27.900–Rp35.900) serta edisi spesial dasi Nanami Kento Jujutsu Kaisen. Order langsung via Shopee atau TikTok Shop / Tokopedia.",
  priceRange: {
    low: 27900,
    high: 35900,
    label: "Rp27.900 – Rp35.900",
  },
  keywords: [
    "dasi y2k",
    "dasi goth",
    "dasi gothic",
    "dasi cybersigilism",
    "dasi streetwear",
    "dasi reworked",
    "dasi handmade diy",
    "dasi alternatif",
    "dasi rantai",
    "dasi hitam",
    "dasi metal",
    "dasi punk",
    "dasi grunge",
    "dasi opium",
    "dasi emo",
    "dasi darkwear",
    "dasi avant garde",
    "dasi cybercore",
    "dasi indie sleaze",
    "dasi spiderweb",
    "dasi laba laba",
    "dasi tribal chrome",
    "dasi peniti safety pin",
    "dasi star charm",
    "dasi cross charm",
    "dasi split chain",
    "dasi rantai silver",
    "dasi unisex",
    "dasi nanami kento",
    "dasi jujutsu kaisen",
    "dasi cosplay anime",
    "dasi leopard gold",
    "aksesoris y2k indonesia",
    "aksesoris goth indonesia",
    "aksesoris streetwear indonesia",
    "jual dasi y2k shopee",
    "dasi reworked tokopedia",
    "dasi reworked tiktok shop",
    "RVie Recrafted",
  ],
  links: {
    shopee: "https://id.shp.ee/wUAmRak4",
    nanamiShopee: "https://id.shp.ee/GsaA8FD6",
    tiktokShop: "https://www.tiktok.com/@rvie.recrafted",
    whatsapp:
      "https://wa.me/6282258724734?text=Halo%20RVie%20Recrafted%2C%20saya%20tertarik%20dengan%20koleksi%20dasi%20reworked",
    tiktokProfile: "https://www.tiktok.com/@rvie.recrafted",
  },
};

export interface Product {
  number: string;
  name: string;
  descriptor: string;
  styleTag: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  isNew?: boolean;
  /** Jika true, produk hanya tersedia di link Shopee langsung (tanpa TikTok Shop / Tokopedia). */
  shopeeOnly?: boolean;
  /** Link order Shopee khusus produk (bila berbeda dari katalog utama). */
  shopeeUrl?: string;
}

export const products: Product[] = [
  {
    number: "SPECIAL EDITION",
    name: "NANAMI KENTO TIE",
    styleTag: "Anime · Jujutsu Kaisen · Cosplay",
    descriptor:
      "Dasi instan kuning keemasan (mustard gold) motif leopard hitam khas Nanami Kento dari anime Jujutsu Kaisen. Siap pakai untuk cosplay anime, event, dan outfit statement.",
    image: "/images/nanami_kento.webp",
    alt: "Dasi Nanami Kento RVie Recrafted kuning emas motif leopard hitam instan untuk cosplay anime Jujutsu Kaisen",
    width: 1080,
    height: 1080,
    isNew: true,
    shopeeOnly: true,
    shopeeUrl: siteConfig.links.nanamiShopee,
  },
  {
    number: "01",
    name: "ECLIPSE",
    styleTag: "Goth · Punk · Star Stud",
    descriptor:
      "Dasi hitam reworked dengan tiga star stud metal silver, rantai bertingkat (draped chain) antar bintang, dan tiga peniti (safety pin) bergaya goth, punk, grunge, dan Y2K.",
    image: "/images/eclipse.webp",
    alt: "Dasi Eclipse RVie Recrafted hitam dengan tiga star stud silver rantai bertingkat dan tiga peniti gaya goth punk Y2K",
    width: 1080,
    height: 1080,
  },
  {
    number: "02",
    name: "BROKEN",
    styleTag: "Deconstructed · Grunge · Punk",
    descriptor:
      "Dasi hitam split-chain yang disambung tiga rantai silver, dilengkapi peniti (safety pin), star stud, pyramid stud, dan iron cross charm.",
    image: "/images/model-02.webp",
    alt: "Dasi Broken RVie Recrafted model split chain disambung rantai silver dengan peniti safety pin dan charm gaya grunge punk",
    width: 1254,
    height: 1254,
  },
  {
    number: "03",
    name: "BLOOM",
    styleTag: "Cybersigilism · Opium · Y2K",
    descriptor:
      "Dasi hitam cybersigilism dengan grafis tribal chrome putih dan aksen star stud silver untuk tampilan Y2K, opium, avant-garde, dan cybercore.",
    image: "/images/model-03.webp",
    alt: "Dasi Bloom RVie Recrafted hitam motif cybersigilism tribal chrome putih dengan star stud silver gaya Y2K opium streetwear",
    width: 1254,
    height: 1254,
  },
  {
    number: "04",
    name: "TETHER",
    styleTag: "Streetwear · Grunge · Layered Chain",
    descriptor:
      "Dasi hitam dengan rantai bertingkat asimetris (layered draped chain), double safety pin, star stud, dan double cross charm metal silver.",
    image: "/images/model-04.webp",
    alt: "Dasi Tether RVie Recrafted hitam dengan rantai bertingkat double safety pin dan cross charm gaya Y2K grunge streetwear",
    width: 1254,
    height: 1254,
  },
  {
    number: "05",
    name: "SPIDER",
    styleTag: "Y2K · Goth · Spiderweb",
    descriptor:
      "Dasi hitam reworked motif laba-laba & jaring laba-laba (spiderweb) putih untuk outfit goth, Y2K, cybersigilism, dan dark streetwear.",
    image: "/images/newtie.webp",
    alt: "Dasi Spider RVie Recrafted hitam motif laba-laba dan spiderweb putih gaya Y2K goth cybersigilism streetwear",
    width: 1254,
    height: 1254,
  },
  {
    number: "06",
    name: "FRACTURE",
    styleTag: "Avant-Garde · Punk · Stitched Split",
    descriptor:
      "Dasi hitam reworked potongan diagonal tiga bagian (deconstructed split) yang disambung deretan peniti silver sejajar untuk gaya avant-garde, punk, opium, dan darkwear.",
    image: "/images/fracture.webp",
    alt: "Dasi Fracture RVie Recrafted hitam deconstructed split diagonal disambung deretan peniti silver gaya punk goth avant-garde",
    width: 1080,
    height: 1080,
  },
];

export const styleKeywords = [
  "Dasi Y2K",
  "Dasi Goth",
  "Cybersigilism",
  "Streetwear",
  "Reworked Tie",
  "DIY Handmade Tie",
  "Grunge",
  "Punk",
  "Opium",
  "Darkwear",
  "Avant-Garde",
  "Cybercore",
  "Indie Sleaze",
  "Emo",
  "Dasi Rantai Silver",
  "Nanami Kento Tie",
  "Spiderweb",
  "Unisex",
];

export const faqs = [
  {
    question: "Apa itu dasi Y2K, goth, dan cybersigilism dari RVie Recrafted?",
    answer:
      "Dasi RVie Recrafted adalah dasi hitam reworked DIY handmade dengan detail rantai metal silver, star charm, cross charm, peniti (safety pin), potongan deconstructed, grafis spiderweb, dan motif tribal chrome cybersigilism. Dirancang untuk gaya Y2K, goth, grunge, punk, opium, darkwear, hingga streetwear sehari-hari.",
  },
  {
    question: "Berapa harga dasi RVie Recrafted dan apakah unisex?",
    answer:
      "Koleksi dasi hitam Y2K, goth, cybersigilism, grunge, dan punk (Eclipse, Broken, Bloom, Tether, Spider, dan Fracture) dibanderol sekitar Rp27.900 – Rp35.900 di Shopee. Seluruh koleksi berkonsep unisex sehingga cocok dipakai pria maupun wanita.",
  },
  {
    question: "Di mana bisa order Dasi Nanami Kento Tie edisi spesial?",
    answer:
      "Dasi Nanami Kento Tie (motif leopard kuning emas khas Jujutsu Kaisen) saat ini tersedia eksklusif melalui Shopee langsung di tombol Order pada kartu produknya.",
  },
  {
    question: "Di mana bisa order koleksi dasi hitam RVie Recrafted lainnya?",
    answer:
      "Semua dasi hitam reworked (Eclipse, Broken, Bloom, Tether, Spider, dan Fracture) bisa kamu pesan melalui Shopee atau TikTok Shop / Tokopedia langsung dari halaman ini. Kamu juga bisa chat WhatsApp untuk pertanyaan stok.",
  },
];
