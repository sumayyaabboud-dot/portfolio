import React from 'react';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 50px',
      background: '#ffffff',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      fontFamily: 'sans-serif'
    }}>
      {/* Logo Section */}
      <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#d114a8' }}>
        Sumayya Abboud
      </div>

      {/* Navigation Links */}
      <ul style={{
        display: 'flex',
        listStyle: 'none',
        gap: '25px',
        margin: 0,
        padding: 0
      }}>
        <li>
          <a href="#about" style={{ textDecoration: 'none', color: '#f76a0c', fontWeight: '500' }}>
            About
          </a>
        </li>
        <li>
          <a href="#skills" style={{ textDecoration: 'none', color: '#099e2a', fontWeight: '500' }}>
            Skills
          </a>
        </li>npm
        <li>
          <a href="#projects" style={{ textDecoration: 'none', color: '#0c53b6', fontWeight: '500' }}>
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" style={{ textDecoration: 'none', color: '#eb121d', fontWeight: '500' }}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}