# Orrion Frontend

A modern, professional React frontend application with stunning UI/UX design.

## Features

- ⚡ **Modern React 18** with functional components and hooks
- 🎨 **Tailwind CSS** for utility-first styling
- 🌟 **Glass morphism effects** and smooth animations
- 📱 **Fully responsive** design for all devices
- 🚀 **Performance optimized** with lazy loading
- 🔒 **Type-safe** API integration
- 🎯 **Professional UI/UX** that looks developer-made

## Tech Stack

- React 18
- React Router DOM
- Tailwind CSS
- Lucide React (icons)
- Axios (API calls)
- Framer Motion (animations)

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navbar.js       # Navigation component
├── pages/              # Page components
│   ├── Home.js         # Landing page
│   ├── About.js        # About page
│   └── Contact.js      # Contact page
├── styles/             # Custom styles
├── utils/              # Utility functions
│   └── api.js          # API service
├── App.js              # Main app component
└── index.js            # Entry point
```

## Design Features

- **Glass Morphism**: Modern glass-like UI elements
- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Fade-in and slide-up effects
- **Hover Effects**: Interactive element transformations
- **Professional Typography**: Clean, readable fonts
- **Responsive Grid**: Mobile-first design approach

## API Integration

The frontend is configured to work with the Orrion backend API:

- Base URL: `http://localhost:8000/api/v1`
- Endpoints: `/home`, `/about`, `/contact`
- Authentication ready with JWT token support

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Customization

- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Animations**: Modify CSS classes in `src/index.css`
- **Components**: Add new components in `src/components/`
- **Pages**: Add new pages in `src/pages/` and update routing in `App.js`

## Performance

- Lazy loading for optimal performance
- Optimized images and assets
- Minimal bundle size
- Fast loading times

---

Built with ❤️ by professional developers