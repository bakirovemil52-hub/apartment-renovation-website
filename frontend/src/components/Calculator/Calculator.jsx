import React from 'react';
import { Home, Plus, Trash2, Calculator as CalcIcon } from 'lucide-react';
import Button from '../Button';
import useCalculator from '../../hooks/useCalculator';
import { formatCurrency } from '../../services/calculator';
import './Calculator.css';

const Calculator = () => {
  const {
    params,
    result,
    timeline,
    updateParam,
    addRoom,
    removeRoom,
    updateRoom,
    toggleService,
    calculate,
  } = useCalculator();

  const repairTypes = [
    { value: 'cosmetic', label: 'Косметический', description: 'Базовые работы' },
    { value: 'standard', label: 'Стандартный', description: 'Полный комплекс' },
    { value: 'premium', label: 'Премиум', description: 'Высокое качество' },
    { value: 'elite', label: 'Элитный', description: 'Люкс материалы' },
  ];

  const roomTypes = [
    { value: 'living', label: 'Гостиная' },
    { value: 'bedroom', label: 'Спальня' },
    { value: 'kitchen', label: 'Кухня' },
    { value: 'bathroom', label: 'Ванная' },
    { value: 'corridor', label: 'Коридор' },
  ];

  const services = [
    { key: 'demolition', label: 'Демонтаж' },
    { key: 'electricWiring', label: 'Электрика' },
    { key: 'plumbing', label: 'Сантехника' },
    { key: 'heating', label: 'Отопление' },
    { key: 'airConditioning', label: 'Кондиционирование' },
    { key: 'soundproofing', label: 'Шумоизоляция' },
    { key: 'customFurniture', label: 'Встроенная мебель' },
    { key: 'smartHome', label: 'Умный дом' },
    { key: 'designProject', label: 'Дизайн-проект' },
  ];

  const handleAddRoom = () => {
    addRoom({ type: 'living', area: 0 });
  };

  return (
    <div className="calculator">
      <div className="calculator__header">
        <CalcIcon size={32} />
        <h2>Калькулятор стоимости ремонта</h2>
        <p>Рассчитайте примерную стоимость ремонта вашей квартиры</p>
      </div>

      <div className="calculator__grid">
        {/* Left: Form */}
        <div className="calculator__form">
          {/* Area Input */}
          <div className="calculator__section">
            <label className="calculator__label">
              <Home size={20} />
              Общая площадь (м²)
            </label>
            <input
              type="number"
              value={params.area || ''}
              onChange={(e) => updateParam('area', Number(e.target.value))}
              placeholder="Введите площадь"
              className="calculator__input"
              min="0"
            />
          </div>

          {/* Repair Type */}
          <div className="calculator__section">
            <label className="calculator__label">Тип ремонта</label>
            <div className="calculator__options">
              {repairTypes.map((type) => (
                <button
                  key={type.value}
                  className={`calculator__option ${params.repairType === type.value ? 'calculator__option--active' : ''}`}
                  onClick={() => updateParam('repairType', type.value)}
                >
                  <span className="calculator__option-title">{type.label}</span>
                  <span className="calculator__option-desc">{type.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Material Quality */}
          <div className="calculator__section">
            <label className="calculator__label">Качество материалов</label>
            <select
              value={params.materialQuality}
              onChange={(e) => updateParam('materialQuality', e.target.value)}
              className="calculator__select"
            >
              <option value="economy">Эконом</option>
              <option value="standard">Стандарт</option>
              <option value="premium">Премиум</option>
              <option value="luxury">Люкс</option>
            </select>
          </div>

          {/* Urgency */}
          <div className="calculator__section">
            <label className="calculator__label">Сроки выполнения</label>
            <select
              value={params.urgency}
              onChange={(e) => updateParam('urgency', e.target.value)}
              className="calculator__select"
            >
              <option value="standard">Стандартные (2-3 месяца)</option>
              <option value="fast">Ускоренные (1-1.5 месяца)</option>
              <option value="urgent">Срочные (до 1 месяца)</option>
            </select>
          </div>

          {/* Rooms (Optional) */}
          <div className="calculator__section">
            <div className="calculator__section-header">
              <label className="calculator__label">Комнаты (опционально)</label>
              <Button
                size="small"
                variant="outline"
                icon={<Plus size={16} />}
                onClick={handleAddRoom}
              >
                Добавить
              </Button>
            </div>
            {params.rooms.map((room, index) => (
              <div key={index} className="calculator__room">
                <select
                  value={room.type}
                  onChange={(e) => updateRoom(index, { type: e.target.value })}
                  className="calculator__room-type"
                >
                  {roomTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={room.area || ''}
                  onChange={(e) => updateRoom(index, { area: Number(e.target.value) })}
                  placeholder="Площадь"
                  className="calculator__room-area"
                  min="0"
                />
                <button
                  className="calculator__room-remove"
                  onClick={() => removeRoom(index)}
                  aria-label="Remove room"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="calculator__section">
            <label className="calculator__label">Дополнительные услуги</label>
            <div className="calculator__services">
              {services.map((service) => (
                <label key={service.key} className="calculator__checkbox">
                  <input
                    type="checkbox"
                    checked={params.additionalServices.includes(service.key)}
                    onChange={() => toggleService(service.key)}
                  />
                  <span>{service.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="calculator__results">
          {result ? (
            <>
              <div className="calculator__result-card calculator__result-card--primary">
                <span className="calculator__result-label">Общая стоимость</span>
                <span className="calculator__result-value">{formatCurrency(result.total)}</span>
                <span className="calculator__result-sublabel">
                  {formatCurrency(result.pricePerSqm)} за м²
                </span>
              </div>

              {timeline && (
                <div className="calculator__result-card">
                  <span className="calculator__result-label">Срок выполнения</span>
                  <span className="calculator__result-value">{timeline.formatted}</span>
                  <span className="calculator__result-sublabel">
                    ~{timeline.days} дней
                  </span>
                </div>
              )}

              <div className="calculator__breakdown">
                <h3>Детализация</h3>
                <div className="calculator__breakdown-item">
                  <span>Базовая стоимость</span>
                  <span>{formatCurrency(result.baseCost)}</span>
                </div>
                {result.servicesCost > 0 && (
                  <div className="calculator__breakdown-item">
                    <span>Доп. услуги</span>
                    <span>{formatCurrency(result.servicesCost)}</span>
                  </div>
                )}
                {result.materialQualityAdjustment !== 0 && (
                  <div className="calculator__breakdown-item">
                    <span>Качество материалов</span>
                    <span>{formatCurrency(result.materialQualityAdjustment)}</span>
                  </div>
                )}
                {result.urgencyAdjustment !== 0 && (
                  <div className="calculator__breakdown-item">
                    <span>Срочность</span>
                    <span>{formatCurrency(result.urgencyAdjustment)}</span>
                  </div>
                )}
                {result.discount > 0 && (
                  <div className="calculator__breakdown-item calculator__breakdown-item--discount">
                    <span>Скидка (площадь &gt; 100м²)</span>
                    <span>-{formatCurrency(result.discount)}</span>
                  </div>
                )}
              </div>

              <div className="calculator__cta">
                <p>Хотите точный расчет?</p>
                <Button variant="accent" fullWidth>
                  Получить консультацию
                </Button>
              </div>
            </>
          ) : (
            <div className="calculator__placeholder">
              <CalcIcon size={64} />
              <p>Заполните параметры для расчета стоимости</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
