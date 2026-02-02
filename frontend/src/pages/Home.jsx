import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Award, Clock } from 'lucide-react';
import Button from '../components/Button';
import { getWhatsAppLink } from '../config/socialLinks';
import './Home.css';

const Home = () => {
  const features = [
    { icon: <Award />, title: '8+ лет опыта', description: 'Профессиональная команда' },
    { icon: <Users />, title: '500+ проектов', description: 'Завершенных объектов' },
    { icon: <Star />, title: '4.9★ рейтинг', description: 'Отзывы клиентов' },
    { icon: <Clock />, title: 'Точно в срок', description: 'Гарантия сроков' },
  ];

  const benefits = [
    'Бесплатный выезд замерщика',
    'Дизайн-проект в подарок',
    'Гарантия на работы 3 года',
    'Фиксированная смета',
    'Профессиональные мастера',
    'Качественные материалы',
  ];

  const repairTypes = [
    {
      title: 'Косметический',
      price: 'от 8 000 сом/м²',
      features: ['Поклейка обоев', 'Покраска стен', 'Укладка ламината', 'Базовый ремонт'],
      image: '🎨',
    },
    {
      title: 'Стандартный',
      price: 'от 15 000 сом/м²',
      features: ['Перепланировка', 'Замена проводки', 'Новая сантехника', 'Качественная отделка'],
      image: '🏗️',
      popular: true,
    },
    {
      title: 'Премиум',
      price: 'от 25 000 сом/м²',
      features: ['Дизайнерская отделка', 'Премиум материалы', 'Встроенная мебель', 'Умный дом'],
      image: '✨',
    },
  ];

  const testimonials = [
    {
      name: 'Анна Петрова',
      text: 'Сделали ремонт квартиры под ключ. Все четко по срокам, качество отличное. Рекомендую!',
      rating: 5,
    },
    {
      name: 'Дмитрий Иванов',
      text: 'Профессиональная команда, адекватные цены. Остался очень доволен результатом.',
      rating: 5,
    },
    {
      name: 'Елена Сидорова',
      text: 'Быстро, качественно, недорого. Превзошли все ожидания. Спасибо большое!',
      rating: 5,
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero__content fade-in">
            <h1 className="hero__title">
              Профессиональный ремонт <span className="text-primary">квартир под ключ</span>
            </h1>
            <p className="hero__subtitle">
              Качественный ремонт с гарантией 3 года. Фиксированная смета без скрытых платежей. 
              Работаем в Бишкеке и области.
            </p>
            <div className="hero__actions">
              <Button
                variant="accent"
                size="large"
                icon={<ArrowRight />}
                onClick={() => window.open(getWhatsAppLink(), '_blank')}
              >
                Получить консультацию
              </Button>
              <Link to="/calculator">
                <Button variant="outline" size="large">
                  Рассчитать стоимость
                </Button>
              </Link>
            </div>
          </div>
          <div className="hero__image fade-in stagger-1">
            <div className="hero__image-placeholder">
              <span className="hero__image-icon">🏠</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features bg-surface-dark">
        <div className="container">
          <div className="features__grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-card__icon">{feature.icon}</div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repair Types */}
      <section>
        <div className="container">
          <div className="section-header text-center">
            <h2>Виды ремонта</h2>
            <p>Выберите подходящий вариант для вашей квартиры</p>
          </div>
          <div className="repair-types">
            {repairTypes.map((type, index) => (
              <div
                key={index}
                className={`repair-type-card ${type.popular ? 'repair-type-card--popular' : ''} fade-in`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {type.popular && <div className="repair-type-card__badge">Популярный</div>}
                <div className="repair-type-card__image">{type.image}</div>
                <h3 className="repair-type-card__title">{type.title}</h3>
                <p className="repair-type-card__price">{type.price}</p>
                <ul className="repair-type-card__features">
                  {type.features.map((feature, i) => (
                    <li key={i}>
                      <CheckCircle size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={type.popular ? 'accent' : 'outline'} fullWidth>
                  Подробнее
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits bg-surface-dark">
        <div className="container">
          <div className="section-header text-center">
            <h2>Почему выбирают нас</h2>
            <p>Гарантируем качество и соблюдение сроков</p>
          </div>
          <div className="benefits__grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item slide-in-left" style={{ animationDelay: `${index * 0.05}s` }}>
                <CheckCircle className="benefit-item__icon" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <div className="container">
          <div className="section-header text-center">
            <h2>Отзывы клиентов</h2>
            <p>Что говорят о нас наши клиенты</p>
          </div>
          <div className="testimonials">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="testimonial-card__rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} fill="var(--color-accent)" color="var(--color-accent)" size={18} />
                  ))}
                </div>
                <p className="testimonial-card__text">"{testimonial.text}"</p>
                <p className="testimonial-card__author">— {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta__content">
            <h2>Готовы начать ремонт?</h2>
            <p>Получите бесплатную консультацию и расчет стоимости прямо сейчас</p>
            <Button
              variant="accent"
              size="large"
              icon={<ArrowRight />}
              onClick={() => window.open(getWhatsAppLink('Здравствуйте! Хочу получить консультацию по ремонту квартиры'), '_blank')}
            >
              Связаться с нами
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
