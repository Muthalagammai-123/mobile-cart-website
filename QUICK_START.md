# 🚀 Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Setup Steps

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend/front
npm install
```

### 2. Start MongoDB
```bash
mongod
```
Keep this terminal running.

### 3. Start Backend Server
Open a new terminal:
```bash
cd backend
npm run dev
```
You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

### 4. Start Frontend
Open another terminal:
```bash
cd frontend/front
npm run dev
```
The app will open in your browser (usually http://localhost:5173)

## 🎯 Quick Test

### Test 1: Create Account & Add to Cart (2 minutes)
1. Click "Sign Up"
2. Enter: Name, Email, Password
3. Click "Sign Up" button
4. Browse products
5. Click "Add to Cart" on any product
6. Click cart icon (top right)
7. ✅ See your product in cart

### Test 2: Cart Persistence (1 minute)
1. Click "Logout"
2. Click "Login"
3. Enter your credentials
4. Click cart icon
5. ✅ Your cart items are still there!

### Test 3: Place Order (2 minutes)
1. Go to cart
2. Click "Place Order"
3. See success message with delivery date
4. Click "Orders" button
5. ✅ See your order with tracking info

### Test 4: Update Order Status (3 minutes)
1. Copy your Order ID from Orders page (e.g., ORD1733456789)
2. Open DevTools (F12) → Application → Local Storage
3. Copy your "token" value
4. Open terminal in backend folder:
```bash
npm install node-fetch
node testOrderStatus.js ORD1733456789 Shipped YOUR_TOKEN_HERE
```
5. Refresh Orders page
6. ✅ See new tracking update!

## 🎨 Features to Try

### Cart Features:
- ✅ Add products
- ✅ Change quantities with +/- buttons
- ✅ Remove items
- ✅ View total price
- ✅ Cart persists after logout

### Order Features:
- ✅ Place orders
- ✅ View order history
- ✅ See delivery estimates
- ✅ Track order status
- ✅ View tracking timeline

### Status Updates:
Try updating orders through these stages:
```bash
# Confirm order
node testOrderStatus.js ORDER_ID Confirmed YOUR_TOKEN

# Ship order
node testOrderStatus.js ORDER_ID Shipped YOUR_TOKEN

# Out for delivery
node testOrderStatus.js ORDER_ID "Out for Delivery" YOUR_TOKEN

# Delivered
node testOrderStatus.js ORDER_ID Delivered YOUR_TOKEN
```

## 📱 User Flow

```
Sign Up → Login → Browse → Add to Cart → View Cart → 
Place Order → Track Order → See Delivery Updates
```

## 🔍 Troubleshooting

### MongoDB not connecting?
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod
```

### Backend not starting?
```bash
# Check if port 5000 is free
# Kill any process using port 5000
# Restart backend
cd backend
npm run dev
```

### Cart not syncing?
- Check if you're logged in
- Check browser console (F12) for errors
- Verify backend is running
- Check if token exists in localStorage

### Orders not showing?
- Make sure you placed an order
- Check if you're logged in
- Refresh the page
- Check backend console for errors

## 📚 Documentation

- **TEST_INSTRUCTIONS.md** - Detailed testing guide
- **API_REFERENCE.md** - API endpoints documentation
- **FEATURES_SUMMARY.md** - Complete features overview

## 🎉 Success Indicators

You'll know everything is working when:
- ✅ You can signup and login
- ✅ Cart items persist after logout
- ✅ Orders show delivery dates
- ✅ Tracking updates appear in timeline
- ✅ Status changes reflect immediately

## 💡 Tips

1. **Keep terminals open**: You need 3 terminals (MongoDB, Backend, Frontend)
2. **Check console**: Always check browser console (F12) for errors
3. **Save token**: Keep your JWT token handy for testing
4. **Test incrementally**: Test each feature one by one
5. **Refresh page**: Sometimes you need to refresh to see updates

## 🚨 Common Mistakes

❌ Forgetting to start MongoDB
❌ Not installing dependencies
❌ Using wrong port numbers
❌ Not including Bearer token in requests
❌ Forgetting to refresh after status updates

## ✅ Checklist

Before testing, make sure:
- [ ] MongoDB is running
- [ ] Backend server is running (port 5000)
- [ ] Frontend is running (port 5173)
- [ ] No console errors
- [ ] You can access http://localhost:5173

## 🎯 Next Steps

After basic testing:
1. Try adding multiple products
2. Test with different users
3. Place multiple orders
4. Update orders to different statuses
5. Test cart with large quantities
6. Try removing and re-adding items

Enjoy your fully functional e-commerce app! 🛒✨
