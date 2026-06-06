const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    totalProducts: 24,
    totalOrders: 18,
    totalCustomers: 14,
    totalRevenue: 6850,
    popularCategory: "Phones"
  });
});

module.exports = router;