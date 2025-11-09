# CryptoNova - Cryptocurrency Tracker Dashboard

A modern, real-time cryptocurrency tracker dashboard built with React.js and Bootstrap. Track live crypto prices, manage your favorites, and stay updated with market trends.

## Features

- **Live Cryptocurrency Prices** - Real-time data for top 50 cryptocurrencies
- **Search & Filter** - Find coins by name or symbol
- **Favorites/Watchlist** - Save your favorite coins with localStorage persistence
- **Market Data** - Price changes, market cap, and rankings
- **Dark/Light Mode** - Toggle between themes
- **Responsive Design** - Mobile-friendly Bootstrap layout
- **Grid & Table Views** - Switch between card grid and table layouts
- **Auto-refresh** - Data updates every 30 seconds

## Tech Stack

- **React.js** - Frontend framework
- **Bootstrap 5** - UI components and responsive design
- **CoinGecko API** - Real-time cryptocurrency data (no API key required)
- **Recharts** - Chart library for price visualization
- **LocalStorage** - Client-side data persistence

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   cd cryptonova
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
cryptonova/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation with search and theme toggle
│   │   ├── CryptoTable.jsx     # Main data display component
│   │   └── CoinCard.jsx        # Individual coin card component
│   ├── utils/
│   │   └── api.js              # CoinGecko API integration
│   ├── App.js                  # Main application component
│   ├── App.css                 # Custom styles
│   └── index.js                # Application entry point
├── public/
│   └── index.html              # HTML template
└── package.json                # Dependencies and scripts
```

## Key Components

### Navbar
- Brand logo and navigation
- Search functionality
- Dark/light mode toggle
- Responsive mobile menu

### CryptoTable
- Grid and table view modes
- Sortable columns (price, market cap, change)
- Loading states and error handling
- Responsive design

### CoinCard
- Individual cryptocurrency display
- Price formatting and change indicators
- Favorite toggle functionality
- Market data visualization

## API Integration

Uses the free CoinGecko API:
- **Endpoint:** `https://api.coingecko.com/api/v3/coins/markets`
- **No API key required**
- **Rate limit:** 50 calls/minute
- **Auto-refresh:** Every 30 seconds

## Features in Detail

### Theme System
- Persistent theme selection
- Bootstrap dark mode integration
- Smooth transitions between themes

### Favorites System
- LocalStorage persistence
- Add/remove favorites
- Visual indicators for favorited coins

### Responsive Design
- Mobile-first approach
- Bootstrap grid system
- Optimized for all screen sizes

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Data Features

- Real-time price updates
- 24-hour price change percentages
- Market capitalization
- Market cap rankings
- Price formatting with proper currency display

## Future Enhancements

- Price charts with historical data
- Portfolio tracking
- Price alerts
- More detailed coin information
- Advanced filtering options
- Export functionality

## License

This project is open source and available under the MIT License.

---

**Powered by [CoinGecko API](https://coingecko.com) • Built using React & Bootstrap**