import React from 'react';

export default function Projects() {
  const myProjects = [
    { title: 'E-Commerce Checkout', desc: 'A multi-step checkout application built with React.', link:'https://github.com/sumayyaabboud-dot/my-first-react-app'},
    { title: 'HomePro Landing Page', desc: 'A modern landing page designed in Figma and developed using Tailwind CSS.', link:'https://github.com/sumayyaabboud-dot/HomePro'},
    { title: 'Digital Business Card', desc:'An interactive and responsive digital business card displaying professional profile info and social links.', link:'https://github.com/sumayyaabboud-dot/Digitl-Business-Card'},
    { title: 'Portfolio Website', desc: 'My personal responsive portfolio built using React.js.', link:'https://github.com/sumayyaabboud-dot/portfolio'}
  ];


  return (
    <section id="projects" style={{ padding: '80px 20px', background: '#f9fafb', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '2rem', color: '#1f2937', textAlign: 'center', marginBottom: '40px' }}>My Projects</h2>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '30px',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {myProjects.map((project, index) => (
          <div key={index} style={{
            background: '#84d1f8',
            padding: '25px',
            borderRadius: '10px',
            width: '300px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ color: '#080d1a', marginBottom: '10px' }}>{project.title}</h3>
            <p style={{ color: '#063980', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '20px' }}>{project.desc}</p>
            <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'none',
              border: 'none',
              color: '#0f49c7',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}