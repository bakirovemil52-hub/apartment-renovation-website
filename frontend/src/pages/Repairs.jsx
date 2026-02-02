import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import { getWhatsAppLink } from '../config/socialLinks';
import './Repairs.css';

const Repairs = () => {
  const repairServices = [
    {
      title: 'Косметический ремонт',
      price: 'от 8 000 сом/м²',
      duration: '1-2 недели',
      description: 'Освежите интерьер без больших затрат',
      features: [
        'Поклейка обоев или покраска стен',
        'Укладка линолеума или ламината',
        'Установка плинтусов',
        'Косметический ремонт потолка',
        'Замена розеток и выключателей',
      ],
      image: '🎨',
    },
    {
      title: 'Стандартный ремонт',
      price: 'от 15 000 сом/м²',
      duration: '1-2 месяца',
      description: 'Комплексное обновление квартиры',
      features: [
        'Демонтаж старого покрытия',
        'Выравнивание стен и потолков',
        'Замена электропроводки',
        'Установка новых дверей и окон',
        'Качественная отделка',
        'Монтаж сантехники',
      ],
      image: '🏗️',
      popular: true,
    },
    {
      title: 'Премиум ремонт',
      price: 'от 25 000 сом/м²',
      duration: '2-3 месяца',
      description: 'Эксклюзивный ремонт с дизайнерской отделкой',
      features: [
        'Авторский дизайн-проект',
        'Премиальные отделочные материалы',
        'Многоуровневые потолки',
        'Встроенная мебель на заказ',
        'Система "Умный дом"',
        'Дизайнерская сантехника и освещение',
      ],
      image: '✨',
    },
    {
      title: 'Элитный ремонт',
      price: 'от 40 000 сом/м²',
      duration: '3-4 месяца',
      description: 'Роскошный ремонт премиум-класса',
      features: [
        'Эксклюзивный дизайн-проект',
        'Материалы класса Lux',
        'Перепланировка помещений',
        'Элитная сантехника и фурнитура',
        'Сложные потолочные конструкции',
        'Индивидуальное освещение',
        'Система климат-контроля',
      ],
      image: '👑',
    },
  ];

  const additionalServices = [
    { title: 'Демонтаж', icon: '🔨', price: 'от 2 000 сом/м²' },
    { title: 'Электрика', icon: '⚡', price: 'от 3 000 сом/м²' },
    { title: 'Сантехника', icon: '🚿', price: 'от 3 500 сом/м²' },
    { title: 'Отопление', icon: '🔥', price: 'от 2 500 сом/м²' },
    { title: 'Кондиционирование', icon: '❄️', price: 'от 4 000 сом/м²' },
    { title: 'Шумоизоляция', icon: '🔇', price: 'от 2 000 сом/м²' },
    { title: 'Встроенная мебель', icon: '🗄️', price: 'от 15 000 за ед.' },
    { title: 'Умный дом', icon: '🏠', price: 'от 10 000 сом/м²' },
    { title: 'Дизайн-проект', icon: '📐', price: 'от 5 000 сом/м²' },
  ];

  return (
    <div className="repairs">
      {/* Hero */}
      <section className="repairs-hero">
        <div className="container">
          <h1 className="fade-in">Виды ремонта квартир</h1>
          <p className="fade-in stagger-1">Профессиональный ремонт любой сложности с гарантией качества</p>
        </div>
      </section>

      {/* Main Services */}
      <section>
        <div className="container">
          <div className="repairs__grid">
            {repairServices.map((service, index) => (
              <div key={index} className={`repair-service ${service.popular ? 'repair-service--popular' : ''} scale-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                {service.popular && <div className="repair-service__badge">Популярный</div>}
                <div className="repair-service__header">
                  <div className="repair-service__image">{service.image}</div>
                  <h3>{service.title}</h3>
                  <p className="repair-service__description">{service.description}</p>
                </div>
                <div className="repair-service__pricing">
                  <div className="repair-service__price">{service.price}</div>
                  <div className="repair-service__duration">Срок: {service.duration}</div>
                </div>
                <ul className="repair-service__features">
                  {service.features.map((feature, i) => (
                    <li key={i}>
                      <CheckCircle size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={service.popular ? 'accent' : 'outline'}
                  fullWidth
                  icon={<ArrowRight size={18} />}
                  onClick={() => window.open(getWhatsAppLink(`Интересует ${service.title}`), '_blank')}
                >
                  Заказать
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-surface-dark">
        <div className="container">
          <div className="section-header text-center">
            <h2>Дополнительные услуги</h2>
            <p>Расширьте возможности вашего ремонта</p>
          </div>
          <div className="additional-services">
            {additionalServices.map((service, index) => (
              <div key={index} className="additional-service fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                <div className="additional-service__icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <p>{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="repairs-cta">
        <div className="container">
          <div className="repairs-cta__content">
            <h2>Не знаете, какой ремонт выбрать?</h2>
            <p>Получите бесплатную консультацию нашего специалиста</p>
            <Button
              variant="accent"
              size="large"
              icon={<ArrowRight />}
              onClick={() => window.open(getWhatsAppLink('Здравствуйте! Нужна консультация по выбору типа ремонта'), '_blank')}
            >
              Получить консультацию
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Repairs;
