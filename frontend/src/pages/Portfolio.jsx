import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import Button from '../components/Button';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { value: 'all', label: 'Все проекты' },
    { value: 'cosmetic', label: 'Косметический' },
    { value: 'standard', label: 'Стандартный' },
    { value: 'premium', label: 'Премиум' },
    { value: 'elite', label: 'Элитный' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Современная квартира 80 м²',
      category: 'standard',
      area: '80 м²',
      duration: '2 месяца',
      type: 'Стандартный ремонт',
      image: '🏡',
      description: 'Полный ремонт двухкомнатной квартиры с перепланировкой',
    },
    {
      id: 2,
      title: 'Премиум студия 45 м²',
      category: 'premium',
      area: '45 м²',
      duration: '1.5 месяца',
      type: 'Премиум ремонт',
      image: '✨',
      description: 'Дизайнерский ремонт студии с премиальными материалами',
    },
    {
      id: 3,
      title: 'Косметический ремонт 65 м²',
      category: 'cosmetic',
      area: '65 м²',
      duration: '3 недели',
      type: 'Косметический ремонт',
      image: '🎨',
      description: 'Быстрое обновление интерьера без больших затрат',
    },
    {
      id: 4,
      title: 'Элитная квартира 120 м²',
      category: 'elite',
      area: '120 м²',
      duration: '4 месяца',
      type: 'Элитный ремонт',
      image: '👑',
      description: 'Эксклюзивный ремонт с авторским дизайном',
    },
    {
      id: 5,
      title: 'Трехкомнатная 95 м²',
      category: 'standard',
      area: '95 м²',
      duration: '2.5 месяца',
      type: 'Стандартный ремонт',
      image: '🏠',
      description: 'Качественный ремонт всех помещений под ключ',
    },
    {
      id: 6,
      title: 'Премиум пентхаус 150 м²',
      category: 'premium',
      area: '150 м²',
      duration: '3 месяца',
      type: 'Премиум ремонт',
      image: '🌟',
      description: 'Роскошный ремонт с панорамными окнами',
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="portfolio">
      {/* Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <h1 className="fade-in">Наши проекты</h1>
          <p className="fade-in stagger-1">
            Более 500 завершенных проектов за 8 лет работы
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="portfolio-filters">
        <div className="container">
          <div className="filters">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`filter-btn ${activeFilter === filter.value ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section>
        <div className="container">
          <div className="portfolio-grid">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="portfolio-card scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="portfolio-card__image">
                  <span className="portfolio-card__icon">{project.image}</span>
                  <div className="portfolio-card__overlay">
                    <Button variant="accent" icon={<Eye size={18} />}>
                      Подробнее
                    </Button>
                  </div>
                </div>
                <div className="portfolio-card__content">
                  <span className="portfolio-card__type">{project.type}</span>
                  <h3 className="portfolio-card__title">{project.title}</h3>
                  <p className="portfolio-card__description">{project.description}</p>
                  <div className="portfolio-card__details">
                    <div className="portfolio-card__detail">
                      <span className="label">Площадь:</span>
                      <span className="value">{project.area}</span>
                    </div>
                    <div className="portfolio-card__detail">
                      <span className="label">Срок:</span>
                      <span className="value">{project.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="portfolio-stats bg-surface-dark">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card fade-in">
              <div className="stat-card__value">500+</div>
              <div className="stat-card__label">Завершенных проектов</div>
            </div>
            <div className="stat-card fade-in stagger-1">
              <div className="stat-card__value">8+</div>
              <div className="stat-card__label">Лет на рынке</div>
            </div>
            <div className="stat-card fade-in stagger-2">
              <div className="stat-card__value">4.9★</div>
              <div className="stat-card__label">Средний рейтинг</div>
            </div>
            <div className="stat-card fade-in stagger-3">
              <div className="stat-card__value">95%</div>
              <div className="stat-card__label">Довольных клиентов</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
