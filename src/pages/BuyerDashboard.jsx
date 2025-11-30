import { useState, useEffect } from 'react';
import axios from 'axios';
import './BuyerDashboard.css';

export default function BuyerDashboard() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  useEffect(() => {
    fetchProducts();
    const storedCart = JSON.parse(localStorage.getItem(`cart_${currentUser.username}`)) || [];
    setCart(storedCart);
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem(`cart_${currentUser.username}`, JSON.stringify(updatedCart));
    alert('Product added to cart!');
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem(`cart_${currentUser.username}`, JSON.stringify(updatedCart));
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    
    if (window.confirm(`Place order for ₹${totalPrice.toFixed(2)}?`)) {
      alert('Order placed successfully! Thank you for your purchase.');
      setCart([]);
      localStorage.setItem(`cart_${currentUser.username}`, JSON.stringify([]));
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  return (
    <div className="buyer-dashboard">
      <h1>Buyer Dashboard</h1>
      <p>Welcome, {currentUser.username}!</p>

      <div className="section">
        <h2>🛒 Shopping Cart</h2>
        {cart.length > 0 ? (
          <div>
            <ul className="cart-items">
              {cart.map((item, index) => (
                <li key={index}>
                  <span>{item.name} - ₹{item.price}</span>
                  <button onClick={() => removeFromCart(index)}>Remove</button>
                </li>
              ))}
            </ul>
            <div className="cart-total">
              <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
              <button onClick={placeOrder} className="order-btn">Place Order</button>
            </div>
          </div>
        ) : (
          <p>Your cart is empty. Browse products below!</p>
        )}
      </div>

      <div className="section">
        <h2>Available Products</h2>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#3498db', fontSize: '1.2rem', padding: '2rem' }}>
            Loading products...
          </p>
        ) : products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card">
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <p className="category">{product.category}</p>
                <p className="description">{product.description}</p>
                <p className="farmer">Sold by: {product.farmer}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </div>
        ) : (
          <p>No products available at the moment.</p>
        )}
      </div>
    </div>
  );
}