const express = require("express");
const router = express.Router();

let orders = [];

router.get("/", (req, res) => {
  res.json(orders);
});

router.post("/", (req, res) => {
  const { customerName, email, phone, address, items, total } = req.body;

  const newOrder = {
    id: orders.length + 1,
    customerName,
    email,
    phone,
    address,
    items,
    total,
    status: "Confirmed",
    createdAt: new Date()
  };

  orders.push(newOrder);

  res.status(201).json({
    message: "Order placed successfully",
    order: newOrder
  });
});

module.exports = router;