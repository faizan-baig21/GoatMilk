// src/components/Footer.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => (
  <footer
    className="bg-black text-white text-center py-4 border-top shadow-sm"
    style={{ fontFamily: 'Segoe UI' }}
  >
    <div className="container">
      <h5
        className="mb-2"
        style={{
          fontWeight: 'bold',
          letterSpacing: '1.5px',
          fontSize: '1.5rem',
        }}
      >
        MilkShop
      </h5>

      <p className="mb-2" style={{ fontSize: '0.95rem', color: '#cccccc' }}>
        &copy; {new Date().getFullYear()} MilkShop. All rights reserved.
      </p>

      <div className="d-flex justify-content-center gap-4 mt-3">
        <a
          href="#"
          className="text-white"
          style={{ fontSize: '1.2rem', transition: '0.3s' }}
          onMouseOver={(e) => (e.currentTarget.style.color = '#00ffcc')}
          onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
        >
          <i className="bi bi-facebook"></i>
        </a>
        <a
          href="#"
          className="text-white"
          style={{ fontSize: '1.2rem', transition: '0.3s' }}
          onMouseOver={(e) => (e.currentTarget.style.color = '#ff66cc')}
          onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
        >
          <i className="bi bi-instagram"></i>
        </a>
        <a
          href="#"
          className="text-white"
          style={{ fontSize: '1.2rem', transition: '0.3s' }}
          onMouseOver={(e) => (e.currentTarget.style.color = '#66ccff')}
          onMouseOut={(e) => (e.currentTarget.style.color = 'white')}
        >
          <i className="bi bi-twitter-x"></i>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
