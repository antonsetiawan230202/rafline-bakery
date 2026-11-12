export const BRAND = {
  name: "RAFLINE BAKERY",
  tagline: "",
  instagram: "https://www.instagram.com/raflinebakery/",
  tiktok: "https://www.tiktok.com/@raflinebakery",
  whatsappNumber: "6281517473724",
};

export const waLink = (message = "Halo RAFLINE BAKERY, saya ingin bertanya dan memesan produknya.") =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const IMAGES = {
  logo: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/934130c71_Logo_bulat.jpg",
  heroChoco: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/883bc26fd_generated_fc5fdbd0.png",
  heroBrownie: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/e35bebbd5_generated_590a2216.png",
  heroCheese: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/9f9869c3f_generated_7cd236bd.png",
  chocoRoll: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/3bf376615_generated_3cd99554.png",
  cheeseRoll: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/5eecf0f31_generated_83bca75c.png",
  brownies: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/c1ee5db5b_generated_a1e6dd3c.png",
  craft: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/8505b9b93_generated_a13fd6cd.png",
  comingCake: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/9bd554cfc_generated_ea897b65.png",
  comingBread: "https://media.base44.com/images/public/6af31c32bc61160418bb31ad/a51ed27a4_generated_b333aec7.png",
};

export const PRODUCTS = [
  {
    id: "crunchy-choco-roll",
    name: "Crunchy Choco Roll",
    kicker: "Chocolate Favorite",
    description:
      "Roll cake lembut dengan isian cokelat crunchy. Tersedia dengan topping cokelat standar atau tanpa topping.",
    notes: ["20 × 7 × 7 cm", "Utuh / 10 potong", "Window box 22 × 11 × 8 cm"],
    image: IMAGES.chocoRoll,
    imageAlt: "Crunchy Choco Roll dengan topping cokelat",
  },
  {
    id: "cheese-buttercream-roll",
    name: "Cheese Buttercream Roll",
    kicker: "Soft & Savory",
    description:
      "Roll cake dengan isian Hollmann Butter Cream Ready-to-Use rasa vanilla dan taburan keju parut. Tersedia dengan topping keju standar atau tanpa topping.",
    notes: ["20 × 7 × 7 cm", "Utuh / 10 potong", "Window box 22 × 11 × 8 cm"],
    image: IMAGES.cheeseRoll,
    imageAlt: "Cheese Buttercream Roll dengan taburan keju parut",
  },
  {
    id: "choco-cheese-roll",
    name: "Choco Cheese Roll",
    kicker: "Chocolate & Cheese",
    description:
      "Roll cake dengan kombinasi isian cokelat dan keju, dilengkapi topping cokelat dan keju atau pilihan tanpa topping.",
    notes: ["20 × 7 × 7 cm", "Utuh / 10 potong", "Window box 22 × 11 × 8 cm"],
    image: IMAGES.heroCheese,
    imageAlt: "Choco Cheese Roll dengan topping cokelat dan keju",
  },
  {
    id: "choco-chip-brownies",
    name: "Choco Chip Brownies",
    kicker: "Fudgy & Chocolatey",
    description:
      "Brownies cokelat chip dengan tekstur fudgy, dijual dalam bentuk utuh dan tidak dipotong.",
    notes: ["10 × 20 cm · box 10 × 20 × 5 cm", "20 × 20 cm · box 20 × 20 × 5 cm", "Window box"],
    image: IMAGES.brownies,
    imageAlt: "Choco Chip Brownies utuh dengan chocolate chips",
  },
];

export const UPCOMING = [
  {
    id: "cake",
    title: "Cake",
    copy: "Lini cake untuk perayaan: ulang tahun, syukuran, dan momen bersama keluarga.",
    image: IMAGES.comingCake,
    imageAlt: "Ilustrasi cake berlapis dengan aksen emas di atas cake stand",
  },
  {
    id: "bread",
    title: "Bread",
    copy: "Roti dengan fermentasi yang sabar, tekstur lembut dan aroma yang hangat.",
    image: IMAGES.comingBread,
    imageAlt: "Roti artisan dengan kerak keemasan di atas meja kayu",
  },
];

export const NAV_LINKS = [
  { label: "Produk", href: "#produk" },
  { label: "Cerita", href: "#cerita" },
  { label: "Cake & Bread", href: "#cake-bread" },
  { label: "Cara Pesan", href: "#pesan" },
];