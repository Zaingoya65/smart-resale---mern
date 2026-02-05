// FeatureCard.jsx
import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="glass-panel" style={{
      padding: '24px',
      transition: 'transform 0.3s ease',
      cursor: 'default',
      background: 'rgba(30, 41, 59, 0.4)' // Slightly more transparent for cards
    }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        marginBottom: '20px',
        display: 'inline-flex',
        padding: '12px',
        background: 'rgba(79, 70, 229, 0.1)',
        borderRadius: '12px',
        color: 'var(--primary-light)'
      }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: 'white' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{description}</p>
    </div>
  );
};

export default FeatureCard;