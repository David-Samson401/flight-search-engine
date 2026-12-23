# ✈️ SpotterFlights - Flight Search Engine
[🔗 Live Demo](https://flight-search-engine-sandy.vercel.app/)

A responsive flight search app built with React, with a price comparison chart, filters and sorting.

> **Demo data:** this app searched flights through the Amadeus Self-Service API until Amadeus closed it on 17 July 2026. It now runs on made-up sample flights in the same response format, so it needs no API keys.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?logo=tailwindcss)

---

##  Features

- **Flight Search** - Search sample flights between any two airports
- **Interactive Price Chart** - Visualize price comparisons across airlines with Recharts
- **Advanced Filtering** - Filter by price, stops, departure time, and airlines
- **Sorting Options** - Sort results by price, duration, or departure time
- **Popular Airlines** - Quick filter pills with airline logos
- **Responsive Design** - Fully responsive UI built with Tailwind CSS
- **Loading States** - Skeleton loaders and smooth transitions
- **Toast Notifications** - User feedback for search actions and errors
- **Trip Type Support** - One-way and round-trip searches
- **Traveler Selection** - Adults, children, and infants support
- **Cabin Class** - Economy, Premium Economy, Business, and First class

---

##  Tech Stack

| Category             | Technology                              |
| -------------------- | --------------------------------------- |
| **Framework**        | React 19.2 with Vite                    |
| **Styling**          | Tailwind CSS v4                         |
| **Charts**           | Recharts                                |
| **Icons**            | Lucide React                            |
| **State Management** | React Hooks (useState, useMemo, useRef) |
| **Data**             | Sample offers in the Amadeus format     |

---

## 📁 Project Structure

```
flight-search-engine/
├── public/
│   ├── airplane.svg          # Favicon
│   └── logos/                 # Airline logo images (.webp)
│       ├── JetBlue.webp
│       ├── American-Airline.webp
│       ├── Emirates.webp
│       └── ... (21 airline logos)
│
├── src/
│   ├── assets/                # Static assets
│   │
│   ├── components/
│   │   ├── charts/
│   │   │   └── PriceTrendChart.jsx    # Price comparison line chart
│   │   │
│   │   ├── filters/
│   │   │   └── FiltersPanel.jsx       # Sidebar filters (price, stops, time, airlines)
│   │   │
│   │   ├── layout/
│   │   │   └── Header.jsx             # App header with logo & account dropdown
│   │   │
│   │   ├── results/
│   │   │   ├── FlightCard.jsx         # Individual flight result card
│   │   │   ├── FlightResults.jsx      # Flight results container with states
│   │   │   └── SortDropdown.jsx       # Sort options dropdown
│   │   │
│   │   ├── search/
│   │   │   ├── CabinClassDropdown.jsx # Cabin class selector
│   │   │   ├── PopularAirlines.jsx    # Airline filter pills (compact & full)
│   │   │   ├── SearchForm.jsx         # Main search form with inputs
│   │   │   ├── SearchSection.jsx      # Search section wrapper
│   │   │   ├── TravelersDropdown.jsx  # Travelers count selector
│   │   │   └── TripTypeDropdown.jsx   # Trip type selector
│   │   │
│   │   └── ui/
│   │       ├── EmptyState.jsx         # Empty/error state components
│   │       ├── LoadingSkeleton.jsx    # Loading skeleton components
│   │       └── Toast.jsx              # Toast notification components
│   │
│   │
│   ├── hooks/
│   │   └── useToast.js                # Toast notification hook
│   │
│   ├── services/
│   │   ├── demoFlights.js             # Builds the sample flight offers
│   │   └── flightOffers.js            # Turns an offer into what the UI shows
│   │
│   ├── App.jsx                        # Main application component
│   ├── App.css                        # App-specific styles
│   ├── index.css                      # Global styles & Tailwind imports
│   └── main.jsx                       # React entry point
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### 1. Clone the repository

```bash
git clone https://github.com/David-Samson401/flight-search-engine.git
cd flight-search-engine
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

##  Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

##  Sample data

`src/services/demoFlights.js` builds the offers. The same route and date always give the same flights. To connect a live provider, replace `searchFlights` with a call to your own backend, and keep the API key there: anything in a `VITE_` variable ends up in the browser.

##  UI Components

### Core Components

- **SearchSection** - Complete search form with trip type, travelers, cabin class
- **FiltersPanel** - Sidebar with price slider, stops, departure time, airlines
- **FlightResults** - Results list with loading, empty, and error states
- **FlightCard** - Expandable card with flight details, badges, and booking button
- **PriceTrendChart** - Interactive line chart comparing airline prices

### UI Utilities

- **Toast** - Success, error, warning, info notifications
- **LoadingSkeleton** - Animated loading placeholders
- **EmptyState** - Initial, no-results, and error states

---

##  Responsive Design

The app is fully responsive with breakpoints:

- **Mobile**: Single column layout
- **Tablet**: Adjusted grid, collapsible filters
- **Desktop**: Full 12-column grid with sidebar

---

##  Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


---

##  Author

Built by [David Ogik](https://david-ogik-portfolio.vercel.app).

---

## Acknowledgments

- [Recharts](https://recharts.org/) - Charting library
- [Lucide](https://lucide.dev/) - Icon library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
