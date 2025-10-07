// src/components/Signup.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this data would be sent to a registration API endpoint
    console.log('Signup attempt with:', { username, email, password });
    
    // Basic validation/API call logic goes here
    if (username && email && password) {
      alert(`New user registered: ${username}`);
      // Redirect user to login or home page upon successful registration
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <section className='section-signup'>
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', maxWidth: '350px', margin: '20px auto' }}>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box',border: '2px solid #ccc', borderRadius: '5px', }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label htmlFor="email"><h4>Email:</h4></label>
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
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box',border: '2px solid #ccc', borderRadius: '5px', }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', width: '100%' }}>
          Create Account
        </button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center',color:'black' }}>
        Already have an account? <Link to="/login">Log In</Link>
      </p>
    </div>
    </section>
  );
}

export default Signup;