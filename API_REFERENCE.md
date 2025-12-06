# API Reference

## Authentication Endpoints

### POST /api/auth/signup
Create a new user account
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### POST /api/auth/login
Login to existing account
```json
Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "cart": [...],
  "orders": [...]
}
```

## Order & Cart Endpoints
**Note:** All these endpoints require Authorization header with Bearer token

### POST /api/orders/cart/update
Update user's cart
```json
Headers:
{
  "Authorization": "Bearer jwt_token_here"
}

Request:
{
  "cart": [
    {
      "id": 1,
      "name": "iPhone 14 Pro Max",
      "price": 139999,
      "quantity": 2,
      "image": "url",
      "productCode": "ABC123"
    }
  ]
}

Response:
{
  "message": "Cart updated successfully",
  "cart": [...]
}
```

### GET /api/orders/cart
Get user's current cart
```json
Headers:
{
  "Authorization": "Bearer jwt_token_here"
}

Response:
{
  "cart": [...]
}
```

### POST /api/orders/place
Place an order with current cart items
```json
Headers:
{
  "Authorization": "Bearer jwt_token_here"
}

Request:
{
  "cart": [...]
}

Response:
{
  "message": "Order placed successfully! Your order will be delivered by 12 Dec, 2025",
  "order": {
    "id": "ORD1733456789",
    "items": [...],
    "total": 279998,
    "date": "05 Dec, 2025",
    "status": "Processing",
    "estimatedDelivery": "12 Dec, 2025",
    "trackingUpdates": [
      {
        "status": "Order Placed",
        "date": "05 Dec, 2025",
        "time": "10:30 AM",
        "message": "Your order has been placed successfully"
      }
    ]
  }
}
```

### GET /api/orders/myorders
Get all orders for logged-in user
```json
Headers:
{
  "Authorization": "Bearer jwt_token_here"
}

Response:
[
  {
    "id": "ORD1733456789",
    "items": [...],
    "total": 279998,
    "date": "05 Dec, 2025",
    "status": "Shipped",
    "estimatedDelivery": "12 Dec, 2025",
    "trackingUpdates": [...]
  }
]
```

### PATCH /api/orders/update-status/:orderId
Update order status (for testing/admin)
```json
Headers:
{
  "Authorization": "Bearer jwt_token_here"
}

Request:
{
  "status": "Shipped"
}

Response:
{
  "message": "Order status updated",
  "order": {
    "id": "ORD1733456789",
    "status": "Shipped",
    "trackingUpdates": [
      {
        "status": "Shipped",
        "date": "06 Dec, 2025",
        "time": "02:15 PM",
        "message": "Your order has been shipped and is on the way"
      },
      ...
    ]
  }
}
```

## Order Status Flow
1. **Processing** - Order received and being prepared
2. **Confirmed** - Order confirmed and ready for shipment
3. **Shipped** - Order dispatched from warehouse
4. **Out for Delivery** - Order is with delivery partner
5. **Delivered** - Order successfully delivered

## Error Responses
```json
{
  "message": "Error description"
}
```

Common error codes:
- 400: Bad Request (validation errors)
- 401: Unauthorized (invalid/missing token)
- 404: Not Found (user/order not found)
- 500: Internal Server Error
