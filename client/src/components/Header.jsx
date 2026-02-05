// Header.jsx
import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  

  const headerStyle = {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(15, 23, 42, 0.6)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    height: 'var(--header-height, 80px)', // Fallback if variable missing
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.3s ease'
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer'
  };

  const navLinkStyle = {
    color: 'var(--text-muted, #94a3b8)',
    fontWeight: 500,
    fontSize: '0.95rem',
    position: 'relative',
    padding: '8px 16px',
    borderRadius: '50px',
    textDecoration: 'none',
    transition: 'all 0.3s ease'
  };

  return (
    <header style={headerStyle}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div style={logoStyle}>
          <div style={{
            height: '42px',
            width: '42px',
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', // Fallback for var(--gradient-main)
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(79, 70, 229, 0.4)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <Phone size={20} color="white" fill="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'white', margin: 0 }}>
              Smart<span style={{ color: '#a855f7' }}>Resale</span>
            </h1>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" style={{
          background: 'rgba(255,255,255,0.03)',
          padding: '4px', // Reduced padding
          borderRadius: '50px',
          border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          gap: '4px'
        }}>
         
        </nav>

        {/* Status/User Action (Minimal) */}
        <div className="desktop-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981', fontSize: '0.9rem', fontWeight: 500 }}>
            <span style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%', boxShadow: '0 0 10px #10B981' }}></span>
            System Live
          </div>
        </div>

        {/* Mobile Toggle */}
        <style>{`
          @media (max-width: 768px) {
            .desktop-nav, .desktop-actions { display: none !important; }
            .mobile-toggle { display: block !important; }
          }
          @media (min-width: 769px) {
            .mobile-toggle { display: none !important; }
          }
        `}</style>

        <button
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ background: 'transparent', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            background: '#0f172a', // Fallback
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 99
          }}>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                style={{ ...navLinkStyle, fontSize: '1.1rem', padding: '12px 0', width: '100%', display: 'block' }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;