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
    id: "choco-crunch",
    name: "Choco Crunch Roll Cake",
    kicker: "Best favorite",
    description:
      "Sponge cake lembut digulung bersama krim cokelat pekat, lalu ditaburi crunch renyah yang memberi kontras di setiap gigitan.",
    notes: ["Cokelat pekat", "Krim lembut", "Crunch renyah"],
    image: IMAGES.chocoRoll,
    imageAlt: "Choco Crunch Roll Cake dengan lapisan krim cokelat dan taburan crunch",
  },
  {
    id: "cheese-butter-cream",
    name: "Cheese Butter Cream Roll Cake",
    kicker: "Lembut & gurih",
    description:
      "Roll cake dengan butter cream gurih dan keju creamy yang lumer, seimbang antara manis dan gurih dengan tekstur super lembut.",
    notes: ["Butter cream", "Keju creamy", "Tekstur lembut"],
    image: IMAGES.cheeseRoll,
    imageAlt: "Cheese Butter Cream Roll Cake dengan taburan keju di atasnya",
  },
  {
    id: "fudgy-brownies",
    name: "Fudgy Brownies",
    kicker: "Padat & lembab",
    description:
      "Brownies dengan tekstur fudgy yang padat, rasa cokelat pekat, dan lapisan tipis renyah di permukaan yang khas.",
    notes: ["Fudgy", "Dark cocoa", "Crust tipis"],
    image: IMAGES.brownies,
    imageAlt: "Fudgy Brownies potongan persegi dengan permukaan retak khas",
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