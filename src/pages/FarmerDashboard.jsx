import { useState, useEffect } from 'react';
import axios from 'axios';
import './FarmerDashboard.css';

export default function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/products/farmer/${currentUser.username}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      alert('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:5000/api/products', {
        name: productName,
        price: price,
        category: category,
        description: description,
        farmer: currentUser.username
      });
      
      alert('Product added successfully!');
      
      setProductName('');
      setPrice('');
      setCategory('');
      setDescription('');
      
      fetchProducts();
    } catch (error) {
      alert('Failed to add product. Please try again.');
      console.error('Error adding product:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }
    
    setLoading(true);
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      alert('Product deleted successfully!');
      fetchProducts();
    } catch (error) {
      alert('Failed to delete product.');
      console.error('Error deleting product:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="farmer-dashboard">
      <h1>Farmer Dashboard</h1>
      <p>Welcome, {currentUser.username}!</p>

      <div className="section">
        <h2>Add New Product</h2>
        <form onSubmit={handleAddProduct}>
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            minLength="3"
            required
          />
          <input
            type="number"
            placeholder="Price (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="1"
            required
          />
          <input
            type="text"
            placeholder="Category (e.g., Processed Food, Handmade)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            minLength="3"
            required
          />
          <textarea
            placeholder="Product Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            minLength="10"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </form>
      </div>

      <div className="section">
        <h2>My Products</h2>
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
                <button onClick={() => deleteProduct(product._id)} disabled={loading}>
                  {loading ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p>No products added yet. Add your first product above!</p>
        )}
      </div>
    </div>
  );
}