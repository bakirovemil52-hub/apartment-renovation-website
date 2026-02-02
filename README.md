# Apartment Renovation Website

A modern, professional website for an apartment renovation company built with React, Vite, and a warm crafted aesthetic.

## Features

- ✨ Modern, responsive design with warm color palette
- 🏠 Service showcase (Cosmetic, Standard, Premium, Elite repairs)
- 🧮 Interactive cost calculator with room-by-room breakdown
- 📸 Portfolio gallery with filtering
- 📞 Contact form with social media integration
- 🎨 Beautiful animations and transitions
- 📱 Fully responsive for all devices
- ⚡ Fast performance with Vite
- 🔌 Ready for backend integration (Go API)

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Styling**: CSS with custom properties

## Project Structure

```
frontend/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── images/          # Image assets (hero, portfolio, repairs)
│   │   ├── icons/           # Icon assets
│   │   └── styles/
│   │       ├── main.css     # Global styles
│   │       └── variables.css # CSS custom properties
│   ├── components/
│   │   ├── Header/          # Navigation header
│   │   ├── Footer/          # Site footer
│   │   ├── Button/          # Reusable button component
│   │   ├── Modal/           # Modal dialog
│   │   └── Calculator/      # Renovation calculator
│   ├── pages/
│   │   ├── Home.jsx         # Landing page
│   │   ├── Repairs.jsx      # Services page
│   │   ├── Calculator.jsx   # Calculator page
│   │   ├── Portfolio.jsx    # Portfolio gallery
│   │   └── Contacts.jsx     # Contact page
│   ├── services/
│   │   ├── api.js           # API integration
│   │   └── calculator.js    # Calculator logic
│   ├── hooks/
│   │   └── useCalculator.js # Calculator custom hook
│   ├── config/
│   │   └── socialLinks.js   # Social media & contact info
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd apartment-renovation-website/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables (optional):
```bash
# Create .env file
VITE_API_URL=http://localhost:8080/api
```

4. Start development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Social Links & Contact Info

Edit `src/config/socialLinks.js` to update:
- WhatsApp number
- Telegram username
- Instagram profile
- Email address
- Phone number
- Office address
- Working hours

### Calculator Pricing

Edit `src/services/calculator.js` to update:
- Base prices per square meter
- Additional services pricing
- Material quality multipliers
- Urgency multipliers
- Room complexity multipliers

### Styling

The design uses CSS custom properties defined in `src/assets/styles/variables.css`:
- Color palette (warm, crafted aesthetic)
- Typography (Playfair Display + Work Sans)
- Spacing scale
- Border radius
- Shadows
- Z-index layers

## Key Components

### Calculator
Interactive renovation cost calculator with:
- Area input (total or room-by-room)
- Repair type selection
- Material quality options
- Additional services
- Real-time cost calculation
- Timeline estimation

### Header
Sticky navigation with:
- Logo and branding
- Main navigation menu
- Contact phone number
- WhatsApp CTA button
- Responsive mobile menu

### Footer
Site footer with:
- Company information
- Navigation links
- Contact details
- Social media links
- Working hours

## API Integration

The site is ready to integrate with a Go backend. API endpoints are defined in `src/services/api.js`:

- `POST /api/contact` - Contact form submission
- `POST /api/calculator/calculate` - Calculator calculation
- `GET /api/portfolio` - Get portfolio items
- `GET /api/repairs/types` - Get repair types
- `POST /api/consultation` - Request consultation
- `GET /api/testimonials` - Get testimonials

Update `VITE_API_URL` in `.env` to point to your backend server.

## Design Philosophy

The website features a warm, crafted aesthetic inspired by professional renovation companies:

- **Typography**: Elegant Playfair Display for headings, clean Work Sans for body text
- **Colors**: Warm terracotta primary color (#D4A574) with deep navy secondary
- **Layout**: Spacious, organized sections with clear hierarchy
- **Animations**: Subtle, professional animations that enhance UX without distraction
- **Images**: Placeholder emoji icons (replace with actual project photos)

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Performance

- Optimized bundle size with Vite
- Lazy loading for routes
- CSS custom properties for theming
- Minimal external dependencies

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, contact: info@renovation.kg

---

**Note**: Replace placeholder images (emoji icons) with actual photographs of renovation projects for production use.
