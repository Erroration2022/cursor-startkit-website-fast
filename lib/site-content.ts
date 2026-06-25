export const site = {
  name: "Sakura Izakaya",
  nameJa: "桜居酒屋",
  tagline: "Authentic Japanese flavors in the heart of your neighborhood.",
  description:
    "A cozy izakaya serving seasonal small plates, fresh sashimi, and warm hospitality since 2018.",
  phone: "(555) 123-4567",
  email: "hello@sakuraizakaya.example",
  address: {
    street: "128 Cherry Blossom Lane",
    city: "Portland, OR 97205",
  },
  hours: [
    { days: "Mon – Thu", time: "5:00 PM – 10:00 PM" },
    { days: "Fri – Sat", time: "5:00 PM – 11:00 PM" },
    { days: "Sunday", time: "4:00 PM – 9:00 PM" },
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Visit", href: "#visit" },
  ],
} as const;

export const menuCategories = [
  {
    title: "Small Plates",
    titleJa: "おつまみ",
    items: [
      {
        name: "Edamame with Sea Salt",
        nameJa: "枝豆",
        price: "$6",
        description: "Steamed soybeans, flaky salt, lemon.",
      },
      {
        name: "Gyoza",
        nameJa: "餃子",
        price: "$9",
        description: "Pan-seared pork and chive dumplings, ponzu.",
      },
      {
        name: "Agedashi Tofu",
        nameJa: "揚げ出し豆腐",
        price: "$8",
        description: "Crispy tofu in dashi broth, grated daikon.",
      },
    ],
  },
  {
    title: "Mains",
    titleJa: "メイン",
    items: [
      {
        name: "Salmon Don",
        nameJa: "サーモン丼",
        price: "$18",
        description: "Fresh salmon over seasoned rice, ikura, nori.",
      },
      {
        name: "Chicken Teriyaki",
        nameJa: "鶏照り焼き",
        price: "$16",
        description: "Grilled chicken, house teriyaki, steamed rice.",
      },
      {
        name: "Tonkotsu Ramen",
        nameJa: "豚骨ラーメン",
        price: "$15",
        description: "Rich pork broth, chashu, soft egg, scallions.",
      },
    ],
  },
  {
    title: "Drinks",
    titleJa: "お飲み物",
    items: [
      {
        name: "House Sake",
        nameJa: "燗酒",
        price: "$8",
        description: "Warm junmai served in a ceramic tokkuri.",
      },
      {
        name: "Matcha Latte",
        nameJa: "抹茶ラテ",
        price: "$5",
        description: "Ceremonial-grade matcha, oat milk.",
      },
      {
        name: "Yuzu Highball",
        nameJa: "柚子ハイボール",
        price: "$10",
        description: "Whisky, yuzu, soda, fresh citrus.",
      },
    ],
  },
] as const;
