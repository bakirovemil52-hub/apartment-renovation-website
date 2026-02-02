import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, MessageCircle, Send } from 'lucide-react';
import { socialLinks, getWhatsAppLink, getTelegramLink } from '../../config/socialLinks';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          {/* Company Info */}
          <div className="footer__section">
            <div className="footer__logo">
              <span className="footer__logo-icon">🏠</span>
              <div>
                <h3 className="footer__logo-title">RenovationPro</h3>
                <p className="footer__logo-subtitle">Ремонт под ключ</p>
              </div>
            </div>
            <p className="footer__description">
              Профессиональный ремонт квартир с гарантией качества. 
              Работаем с 2015 года, более 500 завершенных проектов.
            </p>
            <div className="footer__social">
              <a 
                href={socialLinks.instagram.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
              <a 
                href={getTelegramLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Telegram"
              >
                <Send size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__section">
            <h4 className="footer__title">Навигация</h4>
            <nav className="footer__links">
              <Link to="/" className="footer__link">Главная</Link>
              <Link to="/repairs" className="footer__link">Виды ремонта</Link>
              <Link to="/calculator" className="footer__link">Калькулятор</Link>
              <Link to="/portfolio" className="footer__link">Портфолио</Link>
              <Link to="/contacts" className="footer__link">Контакты</Link>
            </nav>
          </div>

          {/* Services */}
          <div className="footer__section">
            <h4 className="footer__title">Услуги</h4>
            <nav className="footer__links">
              <a href="#cosmetic" className="footer__link">Косметический ремонт</a>
              <a href="#standard" className="footer__link">Стандартный ремонт</a>
              <a href="#premium" className="footer__link">Премиум ремонт</a>
              <a href="#design" className="footer__link">Дизайн-проект</a>
              <a href="#consultation" className="footer__link">Консультация</a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="footer__section">
            <h4 className="footer__title">Контакты</h4>
            <div className="footer__contacts">
              <a href={`tel:${socialLinks.phone.number}`} className="footer__contact">
                <Phone size={18} />
                <span>{socialLinks.phone.formatted}</span>
              </a>
              <a href={`mailto:${socialLinks.email.address}`} className="footer__contact">
                <Mail size={18} />
                <span>{socialLinks.email.address}</span>
              </a>
              <div className="footer__contact">
                <MapPin size={18} />
                <span>{socialLinks.address.full}</span>
              </div>
            </div>
            <div className="footer__hours">
              <p className="footer__hours-title">Режим работы:</p>
              <p>{socialLinks.workingHours.weekdays}</p>
              <p>{socialLinks.workingHours.saturday}</p>
              <p>{socialLinks.workingHours.sunday}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} RenovationPro. Все права защищены.
          </p>
          <div className="footer__legal">
            <a href="/privacy" className="footer__legal-link">Политика конфиденциальности</a>
            <a href="/terms" className="footer__legal-link">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
