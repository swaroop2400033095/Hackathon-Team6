import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginPage.css';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        username,
        password
      });
      
      // Store user data in localStorage
      localStorage.setItem('currentUser', JSON.stringify(response.data.user));
      
      alert(response.data.message);
      
      // Navigate based on role
      if (response.data.user.role === 'admin') {
        navigate('/admin');
        window.location.reload();
      } else if (response.data.user.role === 'farmer') {
        navigate('/farmer');
        window.location.reload();
      } else if (response.data.user.role === 'buyer') {
        navigate('/buyer');
        window.location.reload();
      }
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert('Login failed. Please try again.');
      }
    }
  };

  return (
    <div className="login">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}