# Fluid Thermo-Property Calculator

A cross-platform mobile app (Android, iOS, Web) built with **React Native + Expo** that predicts the **viscosity** and **thermal conductivity** of common fluids based on temperature input.

---

## Features

### Calculator Screen

- **Material selection** — choose from Water, Ethanol, or Glycerol via tap buttons.
- **Temperature input** — enter any temperature in °C; supports keyboard submit (`Enter`/`Done`).
- **Instant results** — displays:
  - Viscosity in **Pa·s** (calculated via the Andrade equation with linear interpolation fallback)
  - Thermal conductivity in **W/m·K** (linear + quadratic polynomial fit)
- **Navigate to graph** — a "View Graph" button routes directly to the graph screen.

### Graph Screen

- **Viscosity vs Temperature** chart for Water (10 °C – 55 °C), rendered with `react-native-chart-kit`.
- **Thermal Conductivity vs Temperature** chart for Water over the same range.
- Smooth line charts with labeled axes and styled gradients.

### Physics Engine (`src/utils/physicsCalculator.ts`)

- **Andrade equation** for viscosity: $\mu = A \times 10^{B / (T - C)}$ (with per-material constants A, B, C).
- **Linear interpolation** within the tabulated dataset as a fallback for in-range temperatures.
- **Polynomial fit** for thermal conductivity extrapolation.
- Easily extensible — add new materials by appending to the `materials` record.

---

## Supported Materials

| Material | Viscosity Model         | Temp Range |
| -------- | ----------------------- | ---------- |
| Water    | Andrade + interpolation | 10 – 45 °C |
| Ethanol  | Andrade + interpolation | 10 – 45 °C |
| Glycerol | Andrade + interpolation | 10 – 45 °C |

---

## Tech Stack

| Layer     | Technology                                |
| --------- | ----------------------------------------- |
| Framework | React Native 0.81 + Expo 54               |
| Routing   | Expo Router (file-based)                  |
| Charts    | react-native-chart-kit + react-native-svg |
| Language  | TypeScript                                |
| Styling   | React Native StyleSheet                   |

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- Expo CLI (`npm install -g expo-cli`) or use `npx`
- [Expo Go](https://expo.dev/go) on your phone, or an Android/iOS emulator

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/<your-username>/fluid-thermo-calc.git
cd fluid-thermo-calc

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

Scan the QR code with Expo Go, or press `a` (Android) / `i` (iOS) / `w` (Web).

---

## Project Structure

```
app/                  # Expo Router screens (file-based routing)
  index.tsx           # Home / Calculator screen
  graph.tsx           # Graph screen
src/
  screens/
    HomeScreen.tsx    # Calculator UI
    GraphScreen.tsx   # Charts UI
  utils/
    physicsCalculator.ts  # Andrade equation, interpolation, material data
constants/
  theme.ts            # App-wide colors/theme
```

---

## Scripts

| Command           | Description                |
| ----------------- | -------------------------- |
| `npm start`       | Start Expo dev server      |
| `npm run android` | Launch on Android emulator |
| `npm run ios`     | Launch on iOS simulator    |
| `npm run web`     | Launch in browser          |
| `npm run lint`    | Run ESLint                 |
