import React from 'react';

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 20px', textAlign: 'center', background: '#ffffff', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '2rem', color: '#06090e', marginBottom: '20px' }}>Get In Touch</h2>
      <p style={{ color: '#1563cf', fontSize: '1.1rem', marginBottom: '30px' }}>
        Feel free to reach out for collaborations or job opportunities!
      </p>
      <div style={{ fontSize: '1.2rem', color: '#030a1b', fontWeight: '500', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p style={{ margin: 0 }}>
          Email: <a href="mailto:sumayyaabboud@gmail.com" style={{ textDecoration: 'none', color: '#0f49c7' }}>sumayyaabboud@gmail.com</a>
        </p>
        <p style={{ margin: 0 }}>
         LinkedIn: <a href="https://www.linkedin.com/in/sumayya-abboud-1b1816390" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#0f49c7' }}>View Profile</a>
        </p>
        <p style={{margin:0}}>
          GitHub: <a href="https://github.com/sumayyaabboud-dot" target="_blank" rel="noopener noreferrer" style={{textDecoration:'none', color:'#0f49c7'}}>View GitHub</a>
        </p>
        
        <p
          style={{margin:0}}>
            Phone: <a href="tel:+96178836069" style={{textDecoration:'none', color:'#0f49c7'}}>+961 78 836 069</a>
        </p>
      </div>
    </section>
  );
}