export const socialLinks = {
  whatsapp: {
    url: 'https://wa.me/996555123456',
    label: 'WhatsApp',
    phone: '+996 555 123 456',
    message: 'Здравствуйте! Интересует ремонт квартиры.'
  },
  
  telegram: {
    url: 'https://t.me/renovation_kg',
    label: 'Telegram',
    username: '@renovation_kg'
  },
  
  instagram: {
    url: 'https://instagram.com/renovation.kg',
    label: 'Instagram',
    username: '@renovation.kg'
  },
  
  email: {
    address: 'info@renovation.kg',
    label: 'Email'
  },
  
  phone: {
    number: '+996 555 123 456',
    formatted: '+996 (555) 123-456',
    label: 'Телефон'
  },
  
  address: {
    street: 'ул. Киевская 77',
    city: 'Бишкек',
    country: 'Кыргызстан',
    full: 'ул. Киевская 77, Бишкек, Кыргызстан'
  },
  
  workingHours: {
    weekdays: 'Пн-Пт: 9:00 - 18:00',
    saturday: 'Сб: 10:00 - 16:00',
    sunday: 'Вс: Выходной'
  }
};

export const getWhatsAppLink = (customMessage) => {
  const message = customMessage || socialLinks.whatsapp.message;
  return `${socialLinks.whatsapp.url}?text=${encodeURIComponent(message)}`;
};

export const getTelegramLink = () => {
  return socialLinks.telegram.url;
};

export default socialLinks;
