import React from 'react';

export default function Skills() {
  const skills = [
    { name: 'HTML5', color: '#22dce2' },
    { name: 'CSS3', color: '#264de4' },
    { name: 'JavaScript', color: '#eed833' },
    { name: 'React', color: '#04222b' },
    { name: 'Tailwind CSS', color: '#259690' },
    { name: 'SQL', color: '#0ef021' },
    { name: 'Figma', color: '#d31c1c' },
    { name: 'Git & GitHub', color: '#f05032' },
    { name: 'Algorithms', color: '#ff5722' },
    { name: 'Java', color: '#ea1f24' },
    { name: 'Visual Basic', color: '#107c41' },
    { name: 'AI Training', color: '#8a2be2' },
    { name: 'Gamified Coding', color: '#4caf50' }
  ];

  return (
    <section id="skills" style={{ padding: '80px 20px', textAlign: 'center', background: '#ffffff', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '2rem', color: '#1f2937', marginBottom: '40px', fontWeight: 'bold' }}>My Skills</h2>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '15px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {skills.map((skill, index) => (
          <div 
            key={index} 
            style={{
              padding: '12px 25px',
              background: '#dbcf21',
              color: '#095806',
              borderRadius: '30px',
              fontWeight: '600',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              border: `1px solid #e2e8f0`,
              transition: 'all 0.3s ease',
              cursor: 'default' 
            }}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}