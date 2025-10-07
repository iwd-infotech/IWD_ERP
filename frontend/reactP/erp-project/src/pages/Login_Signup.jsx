// src/components/Login.js
import React, { useState } from 'react';
import { Link, Navigate, NavLink, redirect, useNavigate } from 'react-router-dom';

function Login_signup() {
    const navigate=useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    //  send this data to an API
    console.log('Login attempt with:', { email, password });
    
    // Basic validation/API call logic goes here
    
    if (email && password) {
        
      alert(`Logging in with email: ${email}`);
    Navigate('/parentdashboard');
      // Redirect or set user state upon success
    } else {
      alert('Please enter both email and password.');
    }
  };

  return (
    <section className='section-login'>
    <div style={{ padding: '20px', border: '2px solid #ccc', borderRadius: '5px', maxWidth: '300px', margin: '50px auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box',border: '2px solid #ccc', borderRadius: '5px', }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box',border: '2px solid #ccc', borderRadius: '5px',}}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
          Log In
        </button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center' ,color:'black'
      }}>
        Don't have an account? <NavLink to="/signup">Sign Up</NavLink>
      </p>
    </div>
    </section>
  );
}

export default Login_signup;