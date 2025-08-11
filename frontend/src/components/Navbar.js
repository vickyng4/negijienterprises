// Example attractive header for React
// Place in: frontend/src/components/Header.js

import React from 'react';

const headerStyle = {
  background: 'linear-gradient(90deg, #1e3c72 0%, #2a5298 100%)',
  color: '#fff',
  padding: '20px 0',
  textAlign: 'center',
  boxShadow: '0 4px 8px rgba(30,60,114,0.1)',
  fontFamily: 'Segoe UI, Arial, sans-serif',
  letterSpacing: '2px'
};

const logoStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  marginBottom: '10px',
  display: 'inline-block'
};

const taglineStyle = {
  fontSize: '1.2rem',
  fontStyle: 'italic',
  marginTop: '5px'
};

function Header() {
  return (
    <header style={headerStyle}>
      <span style={logoStyle}>🖨️ Negi Ji Enterprises</span>
      <div style={taglineStyle}>
        CSC, Printing &amp; Online Solutions
      </div>
    </header>
  );
}

export default Header;