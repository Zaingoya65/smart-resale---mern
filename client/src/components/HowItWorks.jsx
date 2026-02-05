// HowItWorks.jsx
import React from 'react';
import { Upload, Cpu, TrendingUp, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload size={24} color="var(--primary)" />,
      title: "Enter Details",
      description: "Provide your phone specifications and upload a photo."
    },
    {
      icon: <Cpu size={24} color="var(--primary)" />,
      title: "AI Analysis",
      description: "Our algorithm analyzes market data and image features."
    },
    {
      icon: <TrendingUp size={24} color="var(--primary)" />,
      title: "Price Prediction",
      description: "Get accurate resale price based on current market trends."
    },
    {
      icon: <CheckCircle size={24} color="var(--primary)" />,
      title: "Get Results",
      description: "Receive instant estimate with market insights."
    }
  ];

  const sectionStyle = {
    padding: '100px 0',
    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.2))',
    position: 'relative'
  };

  const stepCardStyle = {
    background: 'var(--bg-card)',
    padding: '32px',
    borderRadius: '24px',
    textAlign: 'center',
    border: 'var(--border-glass)',
    position: 'relative',
    height: '100%'
  };

  const numberBadge = {
    position: 'absolute',
    top: '-16px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '32px',
    height: '32px',
    background: 'var(--gradient-main)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    color: 'white',
    fontSize: '0.9rem',
    boxShadow: '0 4px 10px rgba(79, 70, 229, 0.4)'
  };

  return (
    <section id="how-it-works" style={sectionStyle}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
            How It Works
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>
            Get your phone's resale value in four simple steps
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '32px',
          position: 'relative'
        }}>
          {steps.map((step, index) => (
            <div key={index} style={stepCardStyle}>
              <div style={numberBadge}>{index + 1}</div>
              <div style={{
                width: '64px',
                height: '64px',
                background: 'rgba(79, 70, 229, 0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '16px auto 24px'
              }}>
                {step.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;