# Advanced Fraction Visualizer

A modern, highly interactive web application for visualizing fractions and mixed numbers. Built with **React** and **Vite**, this tool provides real-time mathematical visualizations with a premium dark-themed aesthetic.

## 🚀 Key Features

### 🔢 Advanced Mathematical Logic
- **Mixed Number Support**: Handles whole numbers along with fractional parts.
- **Improper Fraction Detection**: Automatically identifies improper fractions and displays their total value (e.g., 85/25) in a dedicated badge.
- **Smart Simplification**: Detects if a fraction can be simplified (e.g., 25/35 → 5/7) and provides a visual suggestion.
- **Real-time Comparison**: Automatically compares the first two fractions and displays the relationship (`>`, `<`, `=`) in a glowing comparison badge.

### 🎨 Visual Excellence
- **Mathematical Rendering**: Fractions are displayed in a traditional "Pretty Fraction" format (numerator over denominator with a horizontal bar).
- **Interactive SVG Visuals**: 
  - Dynamic circular segments that fill in real-time.
  - Secondary dashed overlays to preview simplified divisions.
  - Smooth SVG transitions and neon glow filters.
- **Dark Mode Aesthetic**: A premium UI with vibrant accents, glassmorphism effects, and micro-animations.

### 📱 UX & Accessibility
- **Touch-Friendly Controls**: Custom number inputs with large `+` and `-` buttons specialized for touchscreens.
- **Responsive & Mobile-First**: The layout automatically stacks components and resizes visualizations for optimal viewing on vertical screens.
- **Dynamic Workspaces**: Add multiple fraction rows using the `+` button and remove them as needed. All rows are persisted automatically.
- **State Persistence**: Your work is saved to `localStorage`, so you can resume your session at any time.

## 🛠️ Technology Stack

- **Framework**: [React](https://reactjs.org/) (SWC)
- **Bundler**: [Vite](https://vitejs.dev/)
- **Visuals**: Scalable Vector Graphics (SVG)
- **Styling**: Vanilla CSS with modern Flexbox/Grid layouts
- **Persistence**: Web Storage API (localStorage)

## 📦 Getting Started

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
Start the development server:
   ```bash
   npm run dev
   ```

### Building for Production
Generate optimized static files in the `dist/` directory:
   ```bash
   npm run build
   ```

## 🌐 Deployment
This project is fully static and can be easily deployed to:
- **GitHub Pages**: Ideal for showcasing the live project.
- **Android/iOS**: Can be wrapped using **Capacitor** or **Cordova** to create native mobile applications.

---
*Created with ❤️ for intuitive mathematical learning.*
