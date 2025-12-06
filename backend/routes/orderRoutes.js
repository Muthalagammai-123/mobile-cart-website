import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid Token" });
    req.userId = decoded.id;
    next();
  });
};

// Place order
router.post("/place", verifyToken, async (req, res) => {
  const { cart } = req.body;
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  // Calculate estimated delivery (5-7 business days from now)
  const orderDate = new Date();
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);

  const newOrder = {
    id: "ORD" + Date.now(),
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    date: orderDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    status: "Processing",
    estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    trackingUpdates: [
      {
        status: "Order Placed",
        date: orderDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        time: orderDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        message: "Your order has been placed successfully"
      }
    ]
  };

  user.orders.unshift(newOrder);
  user.cart = [];
  await user.save();

  res.json({ 
    message: "Order placed successfully! Your order will be delivered by " + newOrder.estimatedDelivery, 
    order: newOrder 
  });
});

// Get orders
router.get("/myorders", verifyToken, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user.orders);
});

// Update cart
router.post("/cart/update", verifyToken, async (req, res) => {
  try {
    const { cart } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.cart = cart;
    await user.save();

    res.json({ message: "Cart updated successfully", cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get cart
router.get("/cart", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ cart: user.cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (for testing - simulates delivery progress)
router.patch("/update-status/:orderId", verifyToken, async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const user = await User.findById(req.userId);
    
    const orderIndex = user.orders.findIndex(order => order.id === orderId);
    if (orderIndex === -1) return res.status(404).json({ message: "Order not found" });

    const now = new Date();
    const statusMessages = {
      "Processing": "Your order is being processed",
      "Confirmed": "Your order has been confirmed and will be shipped soon",
      "Shipped": "Your order has been shipped and is on the way",
      "Out for Delivery": "Your order is out for delivery",
      "Delivered": "Your order has been delivered successfully"
    };

    user.orders[orderIndex].status = status;
    user.orders[orderIndex].trackingUpdates.push({
      status: status,
      date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      message: statusMessages[status] || "Order status updated"
    });

    await user.save();

    res.json({ message: "Order status updated", order: user.orders[orderIndex] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
