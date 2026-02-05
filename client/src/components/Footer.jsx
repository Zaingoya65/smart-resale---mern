// Footer.jsx
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerStyle = {
    background: 'var(--bg-dark)',
    borderTop: 'var(--border-glass)',
    marginTop: '80px',
    padding: '80px 0 32px'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '40px',
    marginBottom: '64px'
  };

  const socialIconStyle = {
    color: 'var(--text-muted)',
    transition: 'color 0.2s',
    cursor: 'pointer'
  };

  return (
    <footer style={footerStyle}>
      <div className="container">
        <div style={gridStyle}>
          {/* Company Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{
                height: '36px',
                width: '36px',
                background: 'var(--primary)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Phone size={18} color="white" />
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>SmartResale</h2>
              </div>
            </div>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.6 }}>
              Accurate smartphone resale price predictions powered by artificial intelligence.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              <Facebook size={20} style={socialIconStyle} />
              <Twitter size={20} style={socialIconStyle} />
              <Instagram size={20} style={socialIconStyle} />
              <Linkedin size={20} style={socialIconStyle} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '24px' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" className="footer-link" style={{ color: 'var(--text-muted)' }}>Home</a></li>
              <li><a href="#how-it-works" className="footer-link" style={{ color: 'var(--text-muted)' }}>How It Works</a></li>
              <li><a href="#" className="footer-link" style={{ color: 'var(--text-muted)' }}>About Us</a></li>
              <li><a href="#" className="footer-link" style={{ color: 'var(--text-muted)' }}>Contact</a></li>
              <li><a href="#" className="footer-link" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a></li>
            </ul>
          </div>

          {/* Supported Brands */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '24px' }}>Supported Brands</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--text-muted)' }}>
              <li>Samsung</li>
              <li>Apple</li>
              <li>Xiaomi</li>
              <li>OnePlus</li>
              <li>Realme</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '24px' }}>Contact Us</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)' }}>
                <Mail size={18} color="var(--primary)" />
                <span>support@smartresale.com</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)' }}>
                <Phone size={18} color="var(--primary)" />
                <span>+92 300 1234567</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)' }}>
                <MapPin size={18} color="var(--primary)" />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: 'var(--border-glass)', paddingTop: '32px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {currentYear} SmartResale. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;