import React from 'react';
import { Phone, TrendingUp, Shield, Clock, Check } from 'lucide-react';
import PhoneForm from './components/PhoneForm.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FeatureCard from './components/FeatureCard.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import './App.css';

const App = () => {
  const features = [
    {
      icon: <TrendingUp size={32} color="var(--secondary-light)" />,
      title: "AI-Powered Predictions",
      description: "Advanced machine learning algorithms for accurate price estimation."
    },
    {
      icon: <Shield size={32} color="var(--secondary-light)" />,
      title: "Trusted Results",
      description: "Backed by market data and real transaction analysis."
    },
    {
      icon: <Clock size={32} color="var(--secondary-light)" />,
      title: "Instant Estimates",
      description: "Get your phone's resale value in seconds."
    }
  ];

  return (
    <div className="app-wrapper">
      {/* Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <Header />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="animate-fade-in">
            <h1 className="hero-title">
              Know Your Phone's<br />
              <span className="gradient-text">True Value</span>
            </h1>
            <p className="hero-subtitle">
              Get accurate resale price predictions for your smartphone using our advanced AI-powered analysis engine.
            </p>
          </div>

          <div className="hero-content-grid">
            {/* Left Column: Features */}
            <div className="features-column animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <FeatureCard key={index} {...feature} />
                ))}
              </div>
              
              <div className="glass-panel" style={{ padding: '32px', marginTop: '32px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', fontWeight: 'bold' }}>Why Choose SmartResale?</h3>
                <ul className="trust-badge-list">
                  <li className="trust-badge-item">
                    <div className="check-icon"><Check size={14} /></div>
                    <span>Market data from thousands of transactions</span>
                  </li>
                  <li className="trust-badge-item">
                    <div className="check-icon"><Check size={14} /></div>
                    <span>Image analysis for condition assessment</span>
                  </li>
                  <li className="trust-badge-item">
                    <div className="check-icon"><Check size={14} /></div>
                    <span>Regular algorithm updates for accuracy</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="form-column animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="glass-panel" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                  <div style={{ background: 'var(--primary)', padding: '12px', borderRadius: '12px' }}>
                    <Phone size={24} color="white" />
                  </div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Phone Details</h2>
                </div>
                <PhoneForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
     
      <Footer />
    </div>
  );
};

export default App;