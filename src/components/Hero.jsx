import React from 'react';

export default function Hero() {
  return (
    <section id="home" style={{
      padding: '100px 20px',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#0f49c7', marginBottom: '40px' }}>
        Welcome To My Portfolio
      </h1>
      <p style={{ fontSize: '1.3rem', color: '#06080c', marginBottom: '40px' }}>
        I am an IT Student & Front-End Developer specializing in React
      </p>
      <div>
        <a href="#projects" style={{
          padding: '12px 24px',
          background: '#a4bef7',
          color: '#141010',
          textDecoration: 'none',
          borderRadius: '5px',
          fontWeight: 'bold',
          marginRight: '15px'
        }}>
          View My Work
        </a>
        <a href="#contact" style={{
          padding: '12px 24px',
          border: '2px solid #2512ca',
          color: '#0a130f',
          textDecoration: 'none',
          borderRadius: '5px',
          fontWeight: 'bold'
        }}>
          Contact Me
        </a>
      </div>
    </section>
  );
}
