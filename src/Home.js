import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

function Home() {
  const currentUser = localStorage.getItem('currentUser');
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome Home</h1>
        <p className="home-subtitle">You've successfully logged into your account</p>
        
        {currentUser && (
          <div className="welcome-message">
            <div className="user-info">
              Logged in as: <strong>{currentUser}</strong>
            </div>
          </div>
        )}
        
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;