import { useState } from 'react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', password: '' });
  const [isSignup, setIsSignup] = useState(false);

  const productsData = [
    {
      id: 1,
      name: "iPhone 14 Pro Max",
      fullName: "iPhone 14 Pro Max (Dawnlight Gold, 8GB RAM, 128GB Storage)",
      price: 139999,
      image: "https://images-cdn.ubuy.co.in/653f5c84baec0b548d29a9b0-restored-apple-iphone-14-pro-max.jpg",
      rating: 5,
      description: "The iPhone 14 Pro Max boasts a large 6.7-inch Super Retina XDR display with ProMotion technology.",
      seller: "Amazon",
      productCode: "387874ktjkjf",
      inStock: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      fullName: "Samsung Galaxy S24 Ultra (Snapdragon 8 Gen 3, 200MP Camera)",
      price: 129999,
      image: "data:image/jpeg;base64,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",
      rating: 4,
      description: "Flagship Samsung device with cutting-edge processor and camera system.",
      seller: "Samsung Store",
      productCode: "SAM24ULTRA",
      inStock: true
    },
    {
      id: 3,
      name: "OnePlus 12",
      fullName: "OnePlus 12 (AMOLED Display, 100W Fast Charging)",
      price: 64999,
      image: "https://m.media-amazon.com/images/I/71YzJwmRFCL.jpg",
      rating: 4,
      description: "Premium OnePlus phone with stunning display and fast charging.",
      seller: "OnePlus Official",
      productCode: "OP12PRO",
      inStock: true
    },
    {
      id: 4,
      name: "Xiaomi 14 Pro",
      fullName: "Xiaomi 14 Pro (Leica Camera, Snapdragon 8 Gen 3)",
      price: 45999,
      image: "https://i.gadgets360cdn.com/products/large/Xiaomi-14-Pro-DB-709x800-1698330513.jpg",
      rating: 3,
      description: "Xiaomi flagship with professional-grade Leica camera system and powerful processor.",
      seller: "Mi Store",
      productCode: "XIAx14PRO",
      inStock: true
    },
    {
      id: 5,
      name: "REALME GT 5 Pro",
      fullName: "REALME GT 5 Pro (High-end performance with curved AMOLED display)",
      price: 45999,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5PlAHHsyIOuP-fWhTJU7hSwSbBgMQW7jHBg&s",
      rating: 4,
      description: "High-end Realme device with AI camera features and curved AMOLED display.",
      seller: "Realme Store",
      productCode: "RMGT5PRO",
      inStock: true
    },
    {
      id: 6,
      name: "Google Pixel 8",
      fullName: "Google Pixel 8 (Clean Android with Tensor G3 chip)",
      price: 85999,
      image: "data:image/jpeg;base64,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",
      rating: 5,
      description: "Pure Android experience with Google's custom Tensor G3 chip and outstanding camera.",
      seller: "Google Store",
      productCode: "PIX8",
      inStock: true
    },
    {
      id: 7,
      name: "IQOO 12",
      fullName: "IQOO 12 (Performance beast with gaming-focused features)",
      price: 52999,
      image: "https://cdn.beebom.com/mobile/2024/01/iQOO-12-Pro.png",
      rating: 5,
      description: "Performance beast designed for gaming with AMOLED panel and advanced cooling.",
      seller: "IQOO Store",
      productCode: "IQ12",
      inStock: true
    },
    {
      id: 8,
      name: "Redmi Prime",
      fullName: "Redmi Prime (Good quality camera and 128 GB storage)",
      price: 15999,
      image: "data:image/jpeg;base64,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",
      rating: 4,
      description: "Budget-friendly option with good camera quality and ample 128GB storage.",
      seller: "Redmi Store",
      productCode: "RDPRIME",
      inStock: true
    }
  ];

 // For login
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm)
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      setUser(data.user);
      setCart(data.cart || []);
      setOrders(data.orders || []);
      setIsLoggedIn(true);
      setCurrentPage("home");
    } else {
      alert(data.message);
    }
  } catch (err) {
    alert("Login failed");
  }
};


  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupForm)
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        setUser(data.user);
        setCart([]);
        setOrders([]);
        setIsLoggedIn(true);
        setCurrentPage("home");
        setSignupForm({ name: '', email: '', password: '' });
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Signup failed");
    }
  };

  // Sync cart with database
  const syncCart = async (updatedCart) => {
    try {
      const token = localStorage.getItem("token");
      await fetch("http://localhost:5000/api/orders/cart/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ cart: updatedCart })
      });
    } catch (err) {
      console.error("Failed to sync cart:", err);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCart([]);
    setOrders([]);
    setCurrentPage('login');
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let updatedCart;
    if (existingItem) {
      updatedCart = cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(updatedCart);
    syncCart(updatedCart);
  };

  const updateQuantity = (productId, change) => {
    const updatedCart = cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0);
    setCart(updatedCart);
    syncCart(updatedCart);
  };

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    setCart(updatedCart);
    syncCart(updatedCart);
  };

 const placeOrder = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/orders/place", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ cart })
    });
    const data = await res.json();
    if (res.ok) {
      alert(data.message);
      setOrders([data.order, ...orders]);
      setCart([]);
      setCurrentPage("orders");
    } else {
      alert(data.message);
    }
  } catch (err) {
    alert("Failed to place order");
  }
};


  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const filteredProducts = productsData.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f9fa' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '3rem', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontWeight: 'bold' }}>
            {isSignup ? '📱 Sign Up' : '🔐 Login'}
          </h2>
          
          <form onSubmit={isSignup ? handleSignup : handleLogin}>
            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' }}
                value={signupForm.name}
                onChange={(e) => setSignupForm({...signupForm, name: e.target.value})}
              />
            )}
            
            <input
              type="email"
              placeholder="Email"
              style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' }}
              value={isSignup ? signupForm.email : loginForm.email}
              onChange={(e) => isSignup 
                ? setSignupForm({...signupForm, email: e.target.value})
                : setLoginForm({...loginForm, email: e.target.value})
              }
            />
            
            <input
              type="password"
              placeholder="Password"
              style={{ width: '100%', padding: '0.75rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' }}
              value={isSignup ? signupForm.password : loginForm.password}
              onChange={(e) => isSignup
                ? setSignupForm({...signupForm, password: e.target.value})
                : setLoginForm({...loginForm, password: e.target.value})
              }
            />
            
            <button 
              type="submit"
              style={{ backgroundColor: '#ffc107', color: '#000', padding: '0.75rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', width: '100%', fontSize: '1rem', marginTop: '1rem' }}
            >
              {isSignup ? 'Sign Up' : 'Login'}
            </button>
          </form>
          
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666' }}>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span 
              style={{ color: '#ffc107', cursor: 'pointer', fontWeight: 'bold' }}
              onClick={() => setIsSignup(!isSignup)}
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </span>
          </p>
        </div>
      </div>
    );
  }

  if (currentPage === 'orders') {
    const getStatusColor = (status) => {
      if (status === 'Processing') return { bg: '#ffc107', color: '#000' };
      if (status === 'Shipped') return { bg: '#007bff', color: '#fff' };
      if (status === 'Delivered') return { bg: '#28a745', color: '#fff' };
      return { bg: '#6c757d', color: '#fff' };
    };

    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: '1px solid #000', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: 'transparent', color: '#000', marginBottom: '2rem' }}
            onClick={() => setCurrentPage('home')}
          >
            ← Back to Home
          </button>

          <h3 style={{ marginBottom: '2rem' }}>📦 Order Tracking</h3>

          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '5rem' }}>📦</div>
              <h4 style={{ marginTop: '1rem' }}>No orders yet</h4>
              <p style={{ color: '#666', marginTop: '0.5rem' }}>Start shopping to see your orders here</p>
              <button 
                style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', marginTop: '1rem' }}
                onClick={() => setCurrentPage('home')}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div>
              {orders.map(order => {
                const statusStyle = getStatusColor(order.status);
                return (
                  <div key={order.id} style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div>
                        <h5 style={{ fontWeight: 'bold', marginBottom: '0.3rem' }}>Order #{order.id}</h5>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>Placed on {order.date}</p>
                      </div>
                      <span style={{ padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold', backgroundColor: statusStyle.bg, color: statusStyle.color }}>
                        {order.status}
                      </span>
                    </div>

                    <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', marginBottom: '1rem' }}>
                      {order.items.map(item => (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                          <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                          <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: '500', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{item.name}</p>
                            <p style={{ color: '#666', fontSize: '0.85rem' }}>Qty: {item.quantity}</p>
                          </div>
                          <p style={{ fontWeight: 'bold', color: '#28a745' }}>Rs.{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>

                    {order.trackingUpdates && order.trackingUpdates.length > 0 && (
                      <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', marginBottom: '1rem' }}>
                        <h6 style={{ fontWeight: 'bold', marginBottom: '0.8rem', fontSize: '0.95rem' }}>📍 Tracking Updates</h6>
                        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                          {order.trackingUpdates.map((update, index) => (
                            <div key={index} style={{ marginBottom: '1rem', position: 'relative' }}>
                              <div style={{ position: 'absolute', left: '-1.5rem', top: '0.2rem', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: index === 0 ? '#28a745' : '#6c757d' }}></div>
                              {index < order.trackingUpdates.length - 1 && (
                                <div style={{ position: 'absolute', left: '-1.25rem', top: '0.8rem', width: '2px', height: 'calc(100% + 0.5rem)', backgroundColor: '#ddd' }}></div>
                              )}
                              <div>
                                <p style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{update.status}</p>
                                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.1rem' }}>{update.message}</p>
                                <p style={{ fontSize: '0.8rem', color: '#999' }}>{update.date} at {update.time}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div style={{ borderTop: '1px solid #eee', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.3rem' }}>Estimated Delivery</p>
                        <p style={{ fontWeight: 'bold' }}>{order.estimatedDelivery}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.3rem' }}>Total Amount</p>
                        <p style={{ fontWeight: 'bold', fontSize: '1.3rem', color: '#28a745' }}>Rs.{order.total.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentPage === 'cart') {
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: '1px solid #000', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: 'transparent', color: '#000', marginBottom: '2rem' }}
            onClick={() => setCurrentPage('home')}
          >
            ← Continue Shopping
          </button>

          <h3 style={{ marginBottom: '2rem' }}>Your Cart: <strong>{totalItems} item(s)</strong></h3>
          
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{ fontSize: '5rem' }}>🛒</div>
              <h4 style={{ marginTop: '1rem' }}>Your cart is empty</h4>
              <button 
                style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', marginTop: '1rem' }}
                onClick={() => setCurrentPage('home')}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
              <div>
                {cart.map(item => (
                  <div key={item.id} style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '1.5rem', marginBottom: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      style={{ width: '100px', height: '100px', objectFit: 'contain' }}
                    />
                    <div style={{ flex: 1 }}>
                      <h6 style={{ fontWeight: 'bold' }}>{item.fullName}</h6>
                      <p style={{ color: '#666', fontSize: '0.9rem' }}>Product # {item.productCode}</p>
                      <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#28a745', margin: '0.5rem 0' }}>Rs.{(item.price * item.quantity).toLocaleString()}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button 
                        style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#dc3545', color: '#fff' }}
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        -
                      </button>
                      <input 
                        type="text" 
                        style={{ width: '60px', textAlign: 'center', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        value={item.quantity}
                        readOnly
                      />
                      <button 
                        style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#007bff', color: '#fff' }}
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#dc3545', color: '#fff' }}
                      onClick={() => removeFromCart(item.id)}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', position: 'sticky', top: '20px' }}>
                <h5 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>Order Summary</h5>
                <hr />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Subtotal:</span>
                  <strong>{totalItems} item(s)</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span>Est. total:</span>
                  <strong style={{ color: '#28a745', fontSize: '1.3rem' }}>Rs.{totalPrice.toLocaleString()}</strong>
                </div>
                <button 
                  style={{ padding: '1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', width: '100%', fontSize: '1.1rem' }}
                  onClick={placeOrder}
                >
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentPage === 'details' && selectedProduct) {
    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: '1px solid #000', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: 'transparent', color: '#000', marginBottom: '2rem' }}
            onClick={() => setCurrentPage('home')}
          >
            ← Back to Home
          </button>
          
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }}
              />
            </div>

            <div>
              <h2 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>{selectedProduct.fullName}</h2>
              <p style={{ color: '#666', marginBottom: '0.5rem' }}>Product # {selectedProduct.productCode}</p>
              <div style={{ color: '#ffc107', fontSize: '1.5rem', margin: '0.5rem 0' }}>{renderStars(selectedProduct.rating)}</div>
              <h3 style={{ color: '#28a745', fontWeight: 'bold', margin: '1rem 0' }}>
                Rs.{selectedProduct.price.toLocaleString()}
              </h3>

              <button 
                style={{ padding: '1rem 3rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', fontSize: '1.1rem', marginBottom: '1rem' }}
                onClick={() => {
                  addToCart(selectedProduct);
                  alert('Product added to cart!');
                }}
              >
                🛒 Add to Cart
              </button>

              <div style={{ marginBottom: '1rem' }}>
                Status: <span style={{ backgroundColor: '#28a745', color: '#fff', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                  {selectedProduct.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>

              <div style={{ borderTop: '1px solid #ddd', paddingTop: '1rem' }}>
                <h5 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Description:</h5>
                <p>{selectedProduct.description}</p>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <strong>Sold by:</strong> {selectedProduct.seller}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <nav style={{ backgroundColor: '#000', color: '#fff', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a style={{ fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer', color: '#fff', textDecoration: 'none' }} onClick={() => setCurrentPage('home')}>
          MOBILE CART
        </a>
        <form style={{ display: 'flex', gap: '0.5rem', flex: '0 0 40%' }} onSubmit={(e) => e.preventDefault()}>
          <input 
            style={{ flex: 1, padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
            type="search" 
            placeholder="Search mobiles..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button style={{ padding: '0.5rem 1.5rem', border: '1px solid #ffc107', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: 'transparent', color: '#ffc107' }} type="submit">Search</button>
        </form>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: '1px solid #ffc107', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: 'transparent', color: '#ffc107' }}
            onClick={() => setCurrentPage('orders')}
          >
            📦 Orders
          </button>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', position: 'relative' }}
            onClick={() => setCurrentPage('cart')}
          >
            🛒 Cart
            {cart.length > 0 && (
              <span style={{ backgroundColor: '#dc3545', color: '#fff', borderRadius: '50%', padding: '0.2rem 0.5rem', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>
          <button 
            style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#dc3545', color: '#fff' }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
        <h4 style={{ marginBottom: '1rem' }}>Welcome, {user?.name}! 👋</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          {filteredProducts.map(product => (
            <div key={product.id} style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <img 
                src={product.image} 
                style={{ width: '100%', height: '200px', objectFit: 'contain', cursor: 'pointer', marginBottom: '1rem' }}
                alt={product.name}
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('details');
                }}
              />
              <h6 style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {product.fullName}
              </h6>
              <div style={{ color: '#ffc107', fontSize: '1.2rem', margin: '0.5rem 0' }}>{renderStars(product.rating)}</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#28a745', margin: '0.5rem 0' }}>Rs.{product.price.toLocaleString()}</div>
              <button 
                style={{ padding: '0.5rem 1.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '500', backgroundColor: '#ffc107', color: '#000', width: '100%', marginTop: '1rem' }}
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('details');
                }}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>

      <footer style={{ backgroundColor: '#000', color: '#fff', textAlign: 'center', padding: '2rem', marginTop: '3rem' }}>
        <p style={{ marginBottom: '0.5rem' }}>&copy; 2025 MOBILE CART. All rights reserved.</p>
        <div>
          <a href="#" style={{ color: '#fff', margin: '0 0.5rem', textDecoration: 'none' }}>Facebook</a>
          <a href="#" style={{ color: '#fff', margin: '0 0.5rem', textDecoration: 'none' }}>Twitter</a>
          <a href="#" style={{ color: '#fff', margin: '0 0.5rem', textDecoration: 'none' }}>Instagram</a>
        </div>
      </footer>
    </div>
  );
};

export default App;