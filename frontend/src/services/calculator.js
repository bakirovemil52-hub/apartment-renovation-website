// Renovation Calculator Service

// Base prices per square meter (in local currency)
const BASE_PRICES = {
  cosmetic: 8000,      // Косметический ремонт
  standard: 15000,     // Стандартный ремонт
  premium: 25000,      // Премиум ремонт
  elite: 40000,        // Элитный ремонт
};

// Additional services pricing
const ADDITIONAL_SERVICES = {
  demolition: 2000,           // Демонтаж (per sqm)
  electricWiring: 3000,       // Электрика (per sqm)
  plumbing: 3500,             // Сантехника (per sqm)
  heating: 2500,              // Отопление (per sqm)
  airConditioning: 4000,      // Кондиционирование (per sqm)
  soundproofing: 2000,        // Шумоизоляция (per sqm)
  customFurniture: 15000,     // Встроенная мебель (per unit)
  smartHome: 10000,           // Умный дом (per sqm)
  designProject: 5000,        // Дизайн-проект (per sqm)
};

// Room complexity multipliers
const ROOM_MULTIPLIERS = {
  kitchen: 1.3,
  bathroom: 1.5,
  living: 1.0,
  bedroom: 1.0,
  corridor: 0.8,
};

// Material quality multipliers
const MATERIAL_QUALITY = {
  economy: 0.8,
  standard: 1.0,
  premium: 1.3,
  luxury: 1.6,
};

// Timeline urgency multipliers
const URGENCY_MULTIPLIERS = {
  standard: 1.0,      // 2-3 месяца
  fast: 1.2,          // 1-1.5 месяца
  urgent: 1.5,        // До 1 месяца
};

/**
 * Calculate basic renovation cost
 * @param {number} area - Total area in square meters
 * @param {string} repairType - Type of repair (cosmetic, standard, premium, elite)
 * @returns {number} Base cost
 */
export const calculateBaseCost = (area, repairType) => {
  const pricePerSqm = BASE_PRICES[repairType] || BASE_PRICES.standard;
  return area * pricePerSqm;
};

/**
 * Calculate cost with room complexity
 * @param {number} baseCost - Base cost
 * @param {Array} rooms - Array of room objects with type and area
 * @returns {number} Adjusted cost
 */
export const calculateWithRoomComplexity = (baseCost, rooms) => {
  if (!rooms || rooms.length === 0) return baseCost;
  
  const totalArea = rooms.reduce((sum, room) => sum + room.area, 0);
  const weightedCost = rooms.reduce((sum, room) => {
    const multiplier = ROOM_MULTIPLIERS[room.type] || 1.0;
    const roomCost = (baseCost / totalArea) * room.area * multiplier;
    return sum + roomCost;
  }, 0);
  
  return weightedCost;
};

/**
 * Calculate additional services cost
 * @param {number} area - Total area
 * @param {Array} services - Array of selected service keys
 * @returns {number} Additional services cost
 */
export const calculateAdditionalServices = (area, services) => {
  if (!services || services.length === 0) return 0;
  
  return services.reduce((total, service) => {
    const price = ADDITIONAL_SERVICES[service] || 0;
    return total + (price * area);
  }, 0);
};

/**
 * Apply material quality multiplier
 * @param {number} cost - Current cost
 * @param {string} quality - Material quality level
 * @returns {number} Adjusted cost
 */
export const applyMaterialQuality = (cost, quality) => {
  const multiplier = MATERIAL_QUALITY[quality] || 1.0;
  return cost * multiplier;
};

/**
 * Apply urgency multiplier
 * @param {number} cost - Current cost
 * @param {string} urgency - Timeline urgency
 * @returns {number} Adjusted cost
 */
export const applyUrgency = (cost, urgency) => {
  const multiplier = URGENCY_MULTIPLIERS[urgency] || 1.0;
  return cost * multiplier;
};

/**
 * Calculate total renovation cost
 * @param {Object} params - Calculation parameters
 * @returns {Object} Detailed cost breakdown
 */
export const calculateTotalCost = (params) => {
  const {
    area,
    repairType = 'standard',
    rooms = [],
    additionalServices = [],
    materialQuality = 'standard',
    urgency = 'standard',
  } = params;
  
  // Calculate base cost
  let baseCost = calculateBaseCost(area, repairType);
  
  // Apply room complexity
  if (rooms.length > 0) {
    baseCost = calculateWithRoomComplexity(baseCost, rooms);
  }
  
  // Calculate additional services
  const servicesCost = calculateAdditionalServices(area, additionalServices);
  
  // Apply material quality
  const subtotal = baseCost + servicesCost;
  const withMaterialQuality = applyMaterialQuality(subtotal, materialQuality);
  
  // Apply urgency
  const total = applyUrgency(withMaterialQuality, urgency);
  
  // Calculate discount for large areas
  const discount = area > 100 ? total * 0.05 : 0;
  const finalTotal = total - discount;
  
  return {
    baseCost: Math.round(baseCost),
    servicesCost: Math.round(servicesCost),
    materialQualityAdjustment: Math.round(withMaterialQuality - subtotal),
    urgencyAdjustment: Math.round(total - withMaterialQuality),
    discount: Math.round(discount),
    subtotal: Math.round(subtotal),
    total: Math.round(finalTotal),
    pricePerSqm: Math.round(finalTotal / area),
    breakdown: {
      area,
      repairType,
      materialQuality,
      urgency,
      rooms: rooms.length,
      services: additionalServices.length,
    }
  };
};

/**
 * Estimate project timeline
 * @param {number} area - Total area
 * @param {string} repairType - Type of repair
 * @param {string} urgency - Timeline urgency
 * @returns {Object} Timeline estimation
 */
export const estimateTimeline = (area, repairType, urgency) => {
  // Base timeline in days
  let baseDays = area * 0.5; // 0.5 days per sqm
  
  // Adjust for repair type
  const typeMultipliers = {
    cosmetic: 0.7,
    standard: 1.0,
    premium: 1.3,
    elite: 1.6,
  };
  baseDays *= typeMultipliers[repairType] || 1.0;
  
  // Adjust for urgency
  const urgencyDivisors = {
    standard: 1.0,
    fast: 1.5,
    urgent: 2.0,
  };
  baseDays /= urgencyDivisors[urgency] || 1.0;
  
  const weeks = Math.ceil(baseDays / 7);
  const months = Math.ceil(weeks / 4);
  
  return {
    days: Math.round(baseDays),
    weeks,
    months,
    formatted: `${months} ${months === 1 ? 'месяц' : months < 5 ? 'месяца' : 'месяцев'}`,
  };
};

/**
 * Get recommended repair type based on budget
 * @param {number} budget - Available budget
 * @param {number} area - Total area
 * @returns {string} Recommended repair type
 */
export const recommendRepairType = (budget, area) => {
  const pricePerSqm = budget / area;
  
  if (pricePerSqm >= BASE_PRICES.elite) return 'elite';
  if (pricePerSqm >= BASE_PRICES.premium) return 'premium';
  if (pricePerSqm >= BASE_PRICES.standard) return 'standard';
  return 'cosmetic';
};

/**
 * Format currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount) + ' сом';
};

export default {
  calculateBaseCost,
  calculateWithRoomComplexity,
  calculateAdditionalServices,
  applyMaterialQuality,
  applyUrgency,
  calculateTotalCost,
  estimateTimeline,
  recommendRepairType,
  formatCurrency,
  BASE_PRICES,
  ADDITIONAL_SERVICES,
  ROOM_MULTIPLIERS,
  MATERIAL_QUALITY,
  URGENCY_MULTIPLIERS,
};
