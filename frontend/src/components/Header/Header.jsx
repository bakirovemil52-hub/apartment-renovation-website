import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import Button from '../Button';
import { getWhatsAppLink, socialLinks } from '../../config/socialLinks';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/repairs', label: 'Виды ремонта' },
    { path: '/calculator', label: 'Калькулятор' },
    { path: '/portfolio', label: 'Портфолио' },
    { path: '/contacts', label: 'Контакты' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <div className="header__content">
          {/* Logo */}
          <Link to="/" className="header__logo">
            <span className="header__logo-icon">🏠</span>
            <span className="header__logo-text">
              <span className="header__logo-title">RenovationPro</span>
              <span className="header__logo-subtitle">Ремонт под ключ</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="header__nav header__nav--desktop">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`header__nav-link ${isActive(link.path) ? 'header__nav-link--active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact Actions */}
          <div className="header__actions">
            <a href={`tel:${socialLinks.phone.number}`} className="header__phone">
              <Phone size={18} />
              <span>{socialLinks.phone.formatted}</span>
            </a>
            <Button
              variant="accent"
              size="small"
              icon={<MessageCircle size={18} />}
              onClick={() => window.open(getWhatsAppLink(), '_blank')}
              className="header__cta"
            >
              WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="header__mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="header__nav header__nav--mobile">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`header__nav-link ${isActive(link.path) ? 'header__nav-link--active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="header__mobile-actions">
              <a href={`tel:${socialLinks.phone.number}`} className="header__phone">
                <Phone size={18} />
                <span>{socialLinks.phone.formatted}</span>
              </a>
              <Button
                variant="accent"
                size="medium"
                fullWidth
                icon={<MessageCircle size={18} />}
                onClick={() => window.open(getWhatsAppLink(), '_blank')}
              >
                Написать в WhatsApp
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
