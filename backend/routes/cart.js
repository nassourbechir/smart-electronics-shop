const express = require("express");
const router = express.Router();

let cart = [];

router.get("/", (req, res) => {
  res.json(cart);
});

router.post("/add", (req, res) => {
  const { id, name, price, quantity } = req.body;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += quantity || 1;
  } else {
    cart.push({
      id,
      name,
      price,
      quantity: quantity || 1
    });
  }

  res.json({
    message: "Product added to cart",
    cart
  });
});

router.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { quantity } = req.body;

  cart = cart.map(item =>
    item.id === id ? { ...item, quantity } : item
  );

  res.json({
    message: "Cart updated",
    cart
  });
});

router.delete("/remove/:id", (req, res) => {
  const id = parseInt(req.params.id);
  cart = cart.filter(item => item.id !== id);

  res.json({
    message: "Item removed from cart",
    cart
  });
});

module.exports = router;