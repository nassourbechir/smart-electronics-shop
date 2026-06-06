const express = require("express");
const router = express.Router();

const products = [
  {
    id: 1,
    name: "Samsung Galaxy A25",
    description: "Modern Android smartphone with large display and strong battery.",
    price: 280,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    stock: 20
  },
  {
    id: 2,
    name: "iPhone 13",
    description: "Apple smartphone with powerful camera, fast performance, and elegant design.",
    price: 720,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    stock: 10
  },
  {
    id: 3,
    name: "Tecno Camon 20",
    description: "Affordable smartphone with strong battery and good camera quality.",
    price: 190,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
    stock: 25
  },
  {
    id: 4,
    name: "Infinix Hot 40",
    description: "Budget-friendly smartphone for students, browsing, and social media.",
    price: 160,
    category: "Phones",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500",
    stock: 30
  },
  {
    id: 5,
    name: "HP EliteBook Laptop",
    description: "Powerful laptop for students, office work, and online business.",
    price: 650,
    category: "Computers",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    stock: 12
  },
  {
    id: 6,
    name: "Dell Latitude 5420",
    description: "Business laptop with reliable performance for office and school work.",
    price: 590,
    category: "Computers",
    image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500",
    stock: 14
  },
  {
    id: 7,
    name: "Lenovo ThinkPad X1",
    description: "Professional laptop with strong security and excellent keyboard.",
    price: 850,
    category: "Computers",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    stock: 8
  },
  {
    id: 8,
    name: "Apple MacBook Air M1",
    description: "Lightweight Apple laptop with fast performance and long battery life.",
    price: 950,
    category: "Computers",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    stock: 6
  },
  {
    id: 9,
    name: "LG Smart TV 43 Inch",
    description: "Full HD smart television for movies, YouTube, and streaming.",
    price: 420,
    category: "TVs",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
    stock: 10
  },
  {
    id: 10,
    name: "Samsung 55 Inch 4K TV",
    description: "Large 4K smart TV with clear picture quality and modern design.",
    price: 680,
    category: "TVs",
    image: "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=500",
    stock: 7
  },
  {
    id: 11,
    name: "Sony Bravia 50 Inch",
    description: "Premium smart TV with vivid colors and powerful sound system.",
    price: 760,
    category: "TVs",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500",
    stock: 5
  },
  {
    id: 12,
    name: "TCL Android TV 32 Inch",
    description: "Affordable Android TV suitable for bedrooms and small living rooms.",
    price: 250,
    category: "TVs",
    image: "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=500",
    stock: 15
  },
  {
    id: 13,
    name: "Wireless Headphones",
    description: "Bluetooth headphones with clear sound and long battery life.",
    price: 55,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    stock: 30
  },
  {
    id: 14,
    name: "JBL Bluetooth Speaker",
    description: "Portable speaker with strong bass for indoor and outdoor use.",
    price: 75,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    stock: 18
  },
  {
    id: 15,
    name: "Gaming Keyboard",
    description: "RGB mechanical keyboard for gaming and productivity.",
    price: 45,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500",
    stock: 25
  },
  {
    id: 16,
    name: "Wireless Mouse",
    description: "Comfortable wireless mouse for office, school, and gaming use.",
    price: 18,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    stock: 40
  },
  {
    id: 17,
    name: "USB-C Charger",
    description: "Fast charger suitable for modern smartphones and tablets.",
    price: 22,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500",
    stock: 35
  },
  {
    id: 18,
    name: "Apple Watch Series",
    description: "Smart watch for fitness tracking, calls, and notifications.",
    price: 220,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    stock: 15
  },
  {
    id: 19,
    name: "Samsung Galaxy Watch",
    description: "Smart watch with health tracking, notifications, and long battery life.",
    price: 180,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500",
    stock: 13
  },
  {
    id: 20,
    name: "Fitbit Fitness Tracker",
    description: "Lightweight fitness tracker for steps, heart rate, and sleep monitoring.",
    price: 95,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500",
    stock: 20
  },
  {
    id: 21,
    name: "Canon Printer",
    description: "Color printer for school, home, and office documents.",
    price: 180,
    category: "Printers",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500",
    stock: 8
  },
  {
    id: 22,
    name: "Epson EcoTank Printer",
    description: "Ink-saving printer suitable for businesses and students.",
    price: 260,
    category: "Printers",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500",
    stock: 6
  },
  {
    id: 23,
    name: "External Hard Drive 1TB",
    description: "Portable storage device for files, photos, videos, and backups.",
    price: 65,
    category: "Storage",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
    stock: 22
  },
  {
    id: 24,
    name: "Kingston USB Flash 64GB",
    description: "Small and reliable USB flash drive for quick file transfer.",
    price: 12,
    category: "Storage",
    image: "https://images.unsplash.com/photo-1618410320928-25228d811631?w=500",
    stock: 50
  }
];

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

module.exports = router;