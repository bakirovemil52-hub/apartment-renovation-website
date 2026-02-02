import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Instagram } from 'lucide-react';
import Button from '../components/Button';
import { socialLinks, getWhatsAppLink, getTelegramLink } from '../config/socialLinks';
import './Contacts.css';

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className="contacts">
      {/* Hero */}
      <section className="contacts-hero">
        <div className="container">
          <h1 className="fade-in">Контакты</h1>
          <p className="fade-in stagger-1">
            Свяжитесь с нами удобным способом
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section>
        <div className="container">
          <div className="contacts-grid">
            {/* Contact Information */}
            <div className="contact-info">
              <div className="contact-card fade-in">
                <h3>Свяжитесь с нами</h3>
                
                <div className="contact-item">
                  <div className="contact-item__icon">
                    <Phone />
                  </div>
                  <div className="contact-item__content">
                    <h4>Телефон</h4>
                    <a href={`tel:${socialLinks.phone.number}`}>
                      {socialLinks.phone.formatted}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__icon">
                    <Mail />
                  </div>
                  <div className="contact-item__content">
                    <h4>Email</h4>
                    <a href={`mailto:${socialLinks.email.address}`}>
                      {socialLinks.email.address}
                    </a>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__icon">
                    <MapPin />
                  </div>
                  <div className="contact-item__content">
                    <h4>Адрес</h4>
                    <p>{socialLinks.address.full}</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__icon">
                    <Clock />
                  </div>
                  <div className="contact-item__content">
                    <h4>Режим работы</h4>
                    <p>{socialLinks.workingHours.weekdays}</p>
                    <p>{socialLinks.workingHours.saturday}</p>
                    <p>{socialLinks.workingHours.sunday}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="social-links fade-in stagger-1">
                <h3>Мы в соцсетях</h3>
                <div className="social-buttons">
                  <Button
                    variant="outline"
                    icon={<MessageCircle />}
                    onClick={() => window.open(getWhatsAppLink(), '_blank')}
                  >
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    icon={<Send />}
                    onClick={() => window.open(getTelegramLink(), '_blank')}
                  >
                    Telegram
                  </Button>
                  <Button
                    variant="outline"
                    icon={<Instagram />}
                    onClick={() => window.open(socialLinks.instagram.url, '_blank')}
                  >
                    Instagram
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form fade-in stagger-2">
              <h3>Отправьте заявку</h3>
              <p>Мы свяжемся с вами в ближайшее время</p>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Имя *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Как вас зовут?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Телефон *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+996 555 123 456"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Сообщение *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Расскажите о вашем проекте..."
                  />
                </div>

                {formStatus === 'success' && (
                  <div className="form-message form-message--success">
                    Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.
                  </div>
                )}

                <Button
                  type="submit"
                  variant="accent"
                  size="large"
                  fullWidth
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? 'Отправка...' : 'Отправить заявку'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contacts-map">
        <div className="map-placeholder">
          <MapPin size={48} />
          <p>Карта офиса</p>
          <p className="map-address">{socialLinks.address.full}</p>
        </div>
      </section>
    </div>
  );
};

export default Contacts;
