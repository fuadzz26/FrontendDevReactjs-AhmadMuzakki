# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# Restaurant Finder App

A React-based restaurant finder application with filtering capabilities and detailed restaurant views.

## 🚀 Tech Stack

- **React Version**: 18.2.0
- **Node Version**: v22.22.0 (recommended: v18+ or higher)
- **NPM Version**: 10.9.4 (recommended: v9+ or higher)

## 📦 Dependencies

- `react-router-dom`: For client-side routing
- `tailwindcss`: For styling
- `leaflet` & `react-leaflet`: For map integration

## 🔧 Installation

### Prerequisites
Make sure you have Node.js and npm installed on your machine.

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/YourUsername/FrontendDevReactjs-AhmadMuzakki.git
cd FrontendDevReactjs-AhmadMuzakki
```

2. **Install dependencies using npm**
```bash
npm install
```

**OR using yarn**
```bash
yarn install
```

3. **Start the development server**
```bash
npm start
```

**OR using yarn**
```bash
yarn start
```

The application will open automatically in your browser at `http://localhost:3000`

## 🔐 Login Credentials

Currently, the app doesn't have a login page, but here are the credentials for future authentication:

- **Username**: `ahmad`
- **Password**: `123456`

## 📁 Project Structure

```
restaurant-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── FilterBar.js
│   │   ├── RestaurantCard.js
│   │   ├── ReviewCard.js
│   │   └── MapView.js
│   ├── pages/
│   │   ├── Main.js
│   │   └── Detail.js
│   ├── service/
│   │   ├── api.js
│   │   └── data.json
│   ├── utils/
│   │   └── helpers.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## ✨ Features

### Main Page (Restaurant List)
- Display all restaurants in a grid layout
- **Client-side filters**:
  - Open Now filter (checkbox)
  - Price range filter (dropdown)
- **Server-side filter**:
  - Categories/Cuisines filter (dropdown)
- Load more functionality
- Click "Learn More" to navigate to detail page

### Detail Page
- Restaurant name and rating
- Image gallery
- Interactive map showing restaurant location
- Restaurant information (categories, price range, opening hours)
- Reviews section with user ratings

## 🎨 UI Components

- **RestaurantCard**: Displays individual restaurant with image, rating, category, price, and status
- **FilterBar**: Contains all filter controls (Open Now, Price, Categories)
- **ReviewCard**: Shows user reviews with avatar, name, rating, and comment
- **MapView**: Interactive map using Leaflet

## 🔄 Data Flow

1. **Data Source**: All data is stored in `src/service/data.json`
2. **API Service**: `src/service/api.js` simulates API calls with delay
3. **Filters**: 
   - Client-side: Open Now and Price filters are applied in the frontend
   - Server-side: Category filter triggers new API call
4. **Routing**: React Router DOM handles navigation between pages

## 🌐 Deployment

### Deploy to Netlify

1. Build the project
```bash
npm run build
```

2. Deploy the `build` folder to Netlify:
   - Option 1: Drag and drop the `build` folder to Netlify
   - Option 2: Connect your GitHub repository and enable automatic deployments

## 📝 Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🔗 Links

- **GitHub Repository**: [Add your GitHub URL here]
- **Live Demo**: [Add your Netlify URL here]

## 👨‍💻 Developer

**Ahmad Muzakki**

---

## 📄 License

This project is created for test purposes.
