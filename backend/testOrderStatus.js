// Test script to update order status
// Usage: node testOrderStatus.js <orderId> <status>
// Example: node testOrderStatus.js ORD1234567890 Shipped

import fetch from 'node-fetch';

const orderId = process.argv[2];
const status = process.argv[3];
const token = process.argv[4];

if (!orderId || !status || !token) {
  console.log('Usage: node testOrderStatus.js <orderId> <status> <token>');
  console.log('Available statuses: Processing, Confirmed, Shipped, Out for Delivery, Delivered');
  console.log('\nExample:');
  console.log('node testOrderStatus.js ORD1234567890 Shipped YOUR_JWT_TOKEN');
  process.exit(1);
}

const validStatuses = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

if (!validStatuses.includes(status)) {
  console.log(`Invalid status. Choose from: ${validStatuses.join(', ')}`);
  process.exit(1);
}

async function updateOrderStatus() {
  try {
    const response = await fetch(`http://localhost:5000/api/orders/update-status/${orderId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Order status updated successfully!');
      console.log('Order ID:', data.order.id);
      console.log('New Status:', data.order.status);
      console.log('Latest Update:', data.order.trackingUpdates[0]);
    } else {
      console.log('❌ Error:', data.message);
    }
  } catch (error) {
    console.log('❌ Failed to update order status:', error.message);
  }
}

updateOrderStatus();
