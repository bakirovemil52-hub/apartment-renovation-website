import React from 'react';
import Calculator from '../components/Calculator';
import './CalculatorPage.css';

const CalculatorPage = () => {
  return (
    <div className="calculator-page">
      <section className="calculator-page__hero">
        <div className="container">
          <h1 className="fade-in">Калькулятор стоимости ремонта</h1>
          <p className="fade-in stagger-1">
            Рассчитайте предварительную стоимость ремонта вашей квартиры онлайн
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <Calculator />
        </div>
      </section>

      <section className="calculator-page__info bg-surface-dark">
        <div className="container">
          <h2>Как работает калькулятор?</h2>
          <div className="calculator-page__steps">
            <div className="calculator-step fade-in">
              <div className="calculator-step__number">1</div>
              <h3>Укажите площадь</h3>
              <p>Введите общую площадь квартиры или добавьте комнаты по отдельности</p>
            </div>
            <div className="calculator-step fade-in stagger-1">
              <div className="calculator-step__number">2</div>
              <h3>Выберите тип ремонта</h3>
              <p>От косметического до элитного — подберите подходящий вариант</p>
            </div>
            <div className="calculator-step fade-in stagger-2">
              <div className="calculator-step__number">3</div>
              <h3>Дополнительные услуги</h3>
              <p>Добавьте нужные опции: электрика, сантехника, дизайн-проект</p>
            </div>
            <div className="calculator-step fade-in stagger-3">
              <div className="calculator-step__number">4</div>
              <h3>Получите расчет</h3>
              <p>Мгновенный расчет стоимости с подробной детализацией</p>
            </div>
          </div>

          <div className="calculator-page__note">
            <p><strong>Обратите внимание:</strong> Расчет является предварительным. Для точной оценки необходим выезд специалиста и составление детального проекта.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalculatorPage;
