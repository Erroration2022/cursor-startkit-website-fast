export const site = {
  name: "Demo Hanami Izakaya",
  nameJa: "サンプル花見居酒屋",
  tagline: "A fictional neighborhood izakaya — built as a Cursor & Vercel sample site.",
  description:
    "Sample Japanese restaurant website showcasing seasonal izakaya cooking, warm hospitality, and the spirit of shokunin craftsmanship. All names, stories, and addresses are fictional.",
  phone: "(555) 000-DEMO",
  email: "hello@demo-hanami-sample.example",
  address: {
    street: "999 Demo Sample Street",
    city: "Sample City, SC 00000",
  },
  hours: [
    { days: "Mon – Thu", time: "5:00 PM – 10:00 PM" },
    { days: "Fri – Sat", time: "5:00 PM – 11:00 PM" },
    { days: "Sunday", time: "4:00 PM – 9:00 PM" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Contact", href: "/contact" },
  ],
  disclaimer:
    "This is a demonstration website. All business details, chef biography, and menu items are fictional sample content.",
} as const;

export const homeStory = {
  title: "Our Story",
  titleJa: "私たちの物語",
  paragraphs: [
    "Demo Hanami Izakaya began not as a grand restaurant, but as a small counter where friends gathered after work to share grilled skewers, chilled beer, and quiet conversation. In the early days, our fictional founder, Sample Owner A. Tanaka, rented a narrow storefront on Demo Sample Street and cooked every dish himself — learning that a neighborhood izakaya succeeds when guests feel they have arrived somewhere familiar, even on their first visit.",
    "The name Hanami — flower viewing — reflects our belief that dining should be seasonal and celebratory. We change our menu with the calendar: spring bamboo shoots and cherry-themed small plates, summer chilled tofu and citrus highballs, autumn mushrooms and grilled fish, winter hot pots and warm sake. This rhythm of shun, cooking with what is at its peak, keeps our kitchen humble and our guests curious.",
    "At the heart of our philosophy is shokunin, the craftsman's spirit. Our chefs train for years not to invent spectacle, but to repeat simple tasks with care: sharpening knives, simmering dashi, grilling yakitori over binchotan charcoal until the skin is crisp and the center remains juicy. We believe excellence lives in details guests may never notice — the temperature of rice, the angle of a garnish, the moment a dish should leave the pass.",
    "Omotenashi, thoughtful hospitality without expectation of return, guides how we welcome you. Whether you are celebrating a promotion, meeting a friend, or dining alone with a book, we aim to read the pace you prefer and serve accordingly. Our value is simple: honest food, seasonal ingredients, fair prices, and a room where you can breathe. Demo Hanami Izakaya is a sample story for a sample site — but the principles behind it are real traditions we hope to honor in spirit.",
  ],
} as const;

export const principles = [
  {
    kanji: "匠心",
    romaji: "Shokunin",
    title: "Craftsmanship",
    description:
      "Mastery through repetition. Every cut, simmer, and sear is practiced until it becomes second nature — then refined again.",
  },
  {
    kanji: "旬",
    romaji: "Shun",
    title: "Seasonality",
    description:
      "We build menus around what is freshest now, not what is convenient year-round. Seasons give our kitchen its rhythm.",
  },
  {
    kanji: "おもてなし",
    romaji: "Omotenashi",
    title: "Hospitality",
    description:
      "Anticipating needs before they are spoken — a warmer seat, a quieter corner, a recommendation that fits your mood.",
  },
  {
    kanji: "和",
    romaji: "Wa",
    title: "Harmony",
    description:
      "Balance in flavor, texture, and pace. No single element should overpower; the meal should feel complete and calm.",
  },
] as const;

export const chef = {
  name: "Chef Sample Kenji Yamada",
  nameJa: "山田 健二（サンプル）",
  title: "Head Chef & Fictional Founder",
  image: "/images/chef-portrait.png",
  bio: [
    "Chef Sample Kenji Yamada is a fictional character created for this demonstration website. In our sample story, he grew up in a small port town, watching his grandmother prepare miso soup each morning and his uncle grill fish over charcoal on weekends. Those early memories — the smell of dashi, the sound of sizzling skin — shaped his decision to pursue cooking not as fame, but as a lifelong craft.",
    "After training at a sample culinary academy and spending a decade in fictional kitchens across Osaka and Tokyo, Kenji returned with a simple goal: open an izakaya where technique is visible but never pretentious. He believes guests should taste patience in the broth, discipline in the knife work, and warmth in the service.",
    "Today, Kenji leads a small team of sample cooks who share one rule: treat every plate as if it were served to family. He still works the yakitori grill on busy nights, not because he must, but because fire, he says, keeps a chef honest.",
  ],
  milestones: [
    { year: "Sample 2008", event: "Began apprenticeship at fictional Osaka kitchen" },
    { year: "Sample 2014", event: "Traveled Japan studying regional dashi styles" },
    { year: "Sample 2018", event: "Opened Demo Hanami Izakaya on Demo Sample Street" },
    { year: "Sample 2024", event: "Introduced seasonal tasting menu for sample guests" },
  ],
} as const;

export const featuredDishes = [
  {
    name: "Chef's Yakitori Moriawase",
    nameJa: "焼鳥盛り合わせ",
    description: "Assorted charcoal-grilled skewers — thigh, skin, and negima.",
    image: "/images/food-spread.png",
  },
  {
    name: "Seasonal Sashimi Plate",
    nameJa: "旬の刺身盛り",
    description: "Daily selection of sample-market fish, wasabi, and house soy.",
    image: "/images/food-spread.png",
  },
  {
    name: "House Tonkotsu Ramen",
    nameJa: "豚骨ラーメン",
    description: "Slow-simmered broth, chashu, ajitama egg, and fresh noodles.",
    image: "/images/food-spread.png",
  },
] as const;

export const menuCategories = [
  {
    title: "Small Plates",
    titleJa: "おつまみ",
    description: "Light starters meant for sharing alongside your first drink.",
    items: [
      { name: "Edamame with Sea Salt", nameJa: "枝豆", price: "$6", description: "Steamed soybeans, flaky salt, lemon wedge." },
      { name: "Gyoza", nameJa: "餃子", price: "$9", description: "Pan-seared pork and chive dumplings, ponzu." },
      { name: "Agedashi Tofu", nameJa: "揚げ出し豆腐", price: "$8", description: "Crispy tofu in dashi broth, grated daikon." },
      { name: "Tako Wasabi", nameJa: "たこわさ", price: "$10", description: "Raw octopus with fresh wasabi stem." },
      { name: "Tsukemono Moriawase", nameJa: "漬物盛り", price: "$7", description: "Assorted seasonal pickles, sesame oil." },
    ],
  },
  {
    title: "Yakitori",
    titleJa: "焼鳥",
    description: "Charcoal-grilled skewers finished to order at our sample grill.",
    items: [
      { name: "Negima", nameJa: "ねぎま", price: "$4", description: "Chicken thigh and scallion, tare glaze." },
      { name: "Tsukune", nameJa: "つくね", price: "$5", description: "Chicken meatball, sweet soy, egg yolk dip." },
      { name: "Shishito Peppers", nameJa: "ししとう", price: "$6", description: "Blistered peppers, bonito flakes, sea salt." },
      { name: "Grilled Shiitake", nameJa: "椎茸焼き", price: "$5", description: "Marinated mushrooms, butter, sansho." },
      { name: "Yakitori Moriawase", nameJa: "盛り合わせ", price: "$16", description: "Chef's selection of five skewers." },
    ],
  },
  {
    title: "Sashimi & Seafood",
    titleJa: "刺身・海鮮",
    description: "Fictional daily catch prepared with minimal seasoning.",
    items: [
      { name: "Sake Sashimi", nameJa: "鮭刺身", price: "$14", description: "Sample-farm salmon, citrus soy, shiso." },
      { name: "Hamachi Carpaccio", nameJa: "ハマチのカルパッチョ", price: "$16", description: "Yellowtail, yuzu kosho, micro greens." },
      { name: "Hotate Butter Yaki", nameJa: "ホタテバター焼き", price: "$15", description: "Seared scallops, sake butter, lemon." },
      { name: "Ebi Tempura", nameJa: "海老天ぷら", price: "$13", description: "Crispy shrimp, tentsuyu, grated daikon." },
      { name: "Chirashi Bowl", nameJa: "ちらし丼", price: "$19", description: "Assorted sashimi over seasoned sushi rice." },
    ],
  },
  {
    title: "Mains & Rice",
    titleJa: "メイン・ご飯",
    description: "Hearty plates for a relaxed, unhurried meal.",
    items: [
      { name: "Salmon Don", nameJa: "サーモン丼", price: "$18", description: "Fresh salmon, ikura, nori, seasoned rice." },
      { name: "Chicken Teriyaki", nameJa: "鶏照り焼き", price: "$16", description: "Grilled chicken, house teriyaki, rice." },
      { name: "Tonkotsu Ramen", nameJa: "豚骨ラーメン", price: "$15", description: "Rich pork broth, chashu, soft egg." },
      { name: "Gyudon", nameJa: "牛丼", price: "$14", description: "Simmered beef and onion over steamed rice." },
      { name: "Nasu Dengaku", nameJa: "なす田楽", price: "$12", description: "Grilled eggplant, sweet miso, sesame." },
    ],
  },
  {
    title: "Desserts",
    titleJa: "デザート",
    description: "Gentle endings — not too sweet, always balanced.",
    items: [
      { name: "Matcha Ice Cream", nameJa: "抹茶アイス", price: "$6", description: "Ceremonial matcha, red bean, mochi." },
      { name: "Mizu Yokan", nameJa: "水ようかん", price: "$5", description: "Chilled red bean jelly, seasonal fruit." },
      { name: "Dorayaki", nameJa: "どら焼き", price: "$7", description: "Fluffy pancakes, sweet azuki filling." },
      { name: "Black Sesame Pudding", nameJa: "黒ごまプリン", price: "$6", description: "Silky pudding, kinako crumble." },
    ],
  },
  {
    title: "Drinks",
    titleJa: "お飲み物",
    description: "Sake, shochu, and non-alcoholic pairings for every course.",
    items: [
      { name: "House Sake (Warm)", nameJa: "燗酒", price: "$8", description: "Junmai served in ceramic tokkuri." },
      { name: "Yuzu Highball", nameJa: "柚子ハイボール", price: "$10", description: "Whisky, yuzu, soda, fresh citrus." },
      { name: "Matcha Latte", nameJa: "抹茶ラテ", price: "$5", description: "Ceremonial-grade matcha, oat milk." },
      { name: "Shochu Sour", nameJa: "焼酎サワー", price: "$9", description: "Barley shochu, lemon, sparkling water." },
      { name: "Genmaicha", nameJa: "玄米茶", price: "$3", description: "Roasted brown rice tea, complimentary refill." },
    ],
  },
] as const;

export const contactInfo = {
  reservationNote:
    "For this sample site, reservations are fictional. Call our demo number or email to simulate a booking request.",
  parking:
    "Sample parking is available on Demo Sample Street after 5 PM. Bicycle racks at the front entrance.",
  accessibility:
    "Ground-floor seating available. Please mention accessibility needs when calling.",
  privateEvents:
    "Semi-private counter seating for up to 8 sample guests. Custom menus available with one week's notice.",
} as const;
