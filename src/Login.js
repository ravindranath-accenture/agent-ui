import React, { useState } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[username] === password) {
      setError('');
      localStorage.setItem('currentUser', username);
      navigate('/home');
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-image-section">
          <img 
            src="https://img.freepik.com/free-vector/ai-robot-concept-illustration_114360-9710.jpg" 
            alt="Agentic Bot" 
            className="login-bot-image"
          />
        </div>
        <div className="login-form-section">
          <div className="login-box">
            <div className="page-title">
              <h2>Welcome Back</h2>
              <p>Sign in to your account to continue</p>
            </div>
            <h1>Login</h1>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>
            
            <div className="register-link">
              <p>Don't have an account? <Link to="/register" className="link-btn">Register here</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
