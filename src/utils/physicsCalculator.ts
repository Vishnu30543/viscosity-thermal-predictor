// src/utils/physicsCalculator.ts

// 🌡️ --- Data for Different Materials ---
interface MaterialDataPoint {
  temp: number;              // in °C
  viscosity: number;         // in Pa·s
  conductivity: number;      // in W/m·K
}

interface MaterialInfo {
  name: string;
  data: MaterialDataPoint[];
  constants?: { [key: string]: number }; // optional Andrade constants
  formulaType?: "andrade" | "polynomial";
}

// --- 1. Water Data ---
const waterData: MaterialDataPoint[] = [
  { temp: 10, viscosity: 0.0009549, conductivity: 0.5896 },
  { temp: 15, viscosity: 0.0008706, conductivity: 0.5964 },
  { temp: 20, viscosity: 0.000815, conductivity: 0.6014 },
  { temp: 25, viscosity: 0.0007493, conductivity: 0.6077 },
  { temp: 30, viscosity: 0.0006794, conductivity: 0.6136 },
  { temp: 35, viscosity: 0.0006121, conductivity: 0.6195 },
  { temp: 40, viscosity: 0.0005449, conductivity: 0.6255 },
  { temp: 45, viscosity: 0.0004776, conductivity: 0.6314 },
];

// --- 2. Ethanol Data (approximate experimental data) ---
const ethanolData: MaterialDataPoint[] = [
  { temp: 10, viscosity: 0.00148, conductivity: 0.165 },
  { temp: 15, viscosity: 0.00134, conductivity: 0.167 },
  { temp: 20, viscosity: 0.00120, conductivity: 0.169 },
  { temp: 25, viscosity: 0.00108, conductivity: 0.171 },
  { temp: 30, viscosity: 0.00097, conductivity: 0.173 },
  { temp: 35, viscosity: 0.00087, conductivity: 0.175 },
  { temp: 40, viscosity: 0.00079, conductivity: 0.177 },
  { temp: 45, viscosity: 0.00072, conductivity: 0.179 },
];

// --- 3. Glycerol Data (approximate experimental data) ---
const glycerolData: MaterialDataPoint[] = [
  { temp: 10, viscosity: 1.49, conductivity: 0.281 },
  { temp: 15, viscosity: 1.03, conductivity: 0.283 },
  { temp: 20, viscosity: 0.76, conductivity: 0.285 },
  { temp: 25, viscosity: 0.57, conductivity: 0.287 },
  { temp: 30, viscosity: 0.43, conductivity: 0.289 },
  { temp: 35, viscosity: 0.34, conductivity: 0.291 },
  { temp: 40, viscosity: 0.27, conductivity: 0.293 },
  { temp: 45, viscosity: 0.22, conductivity: 0.295 },
];

// --- Material Configurations ---
const materials: Record<string, MaterialInfo> = {
  water: {
    name: "Water",
    data: waterData,
    constants: { A: 2.414e-5, B: 247.8, C: 140 },
    formulaType: "andrade",
  },
  ethanol: {
    name: "Ethanol",
    data: ethanolData,
    constants: { A: 5.246e-6, B: 1110, C: 73 }, // Approximate Andrade constants
    formulaType: "andrade",
  },
  glycerol: {
    name: "Glycerol",
    data: glycerolData,
    constants: { A: 1.7e-12, B: 2850, C: 0 }, // Highly temperature-dependent
    formulaType: "andrade",
  },
};

// --- Helper: Linear Interpolation ---
function linearInterp(x1: number, y1: number, x2: number, y2: number, x: number): number {
  return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
}

// --- Generic Viscosity Function ---
function getViscosity(material: string, tempC: number): number {
  const mat = materials[material.toLowerCase()];
  if (!mat) throw new Error(`Unknown material: ${material}`);

  const { data, constants } = mat;
  const T = tempC + 273.15;
  let viscosity = 0;

  // Andrade-type fit
  if (constants) {
    const { A, B, C } = constants;
    viscosity = A * Math.pow(10, B / (T - C));
  }

  // Fallback: interpolation within dataset
  const temps = data.map(d => d.temp);
  if (tempC >= temps[0] && tempC <= temps[temps.length - 1]) {
    for (let i = 0; i < data.length - 1; i++) {
      if (tempC >= data[i].temp && tempC <= data[i + 1].temp) {
        viscosity = linearInterp(
          data[i].temp,
          data[i].viscosity,
          data[i + 1].temp,
          data[i + 1].viscosity,
          tempC
        );
        break;
      }
    }
  }

  return viscosity;
}

// --- Generic Thermal Conductivity Function (Polynomial Fit) ---
function getThermalConductivity(material: string, tempC: number): number {
  const mat = materials[material.toLowerCase()];
  if (!mat) throw new Error(`Unknown material: ${material}`);

  // simple quadratic fit from data
  const d = mat.data;
  const avg = d.reduce((sum, val) => sum + val.conductivity, 0) / d.length;
  const base = d[0].conductivity;
  const slope = (d[d.length - 1].conductivity - base) / (d[d.length - 1].temp - d[0].temp);

  return base + slope * (tempC - d[0].temp) + 0.0000002 * (tempC - d[0].temp) ** 2;
}

// --- Main API ---
export function getMaterialProperties(material: string, tempC: number) {
  return {
    material: materials[material.toLowerCase()]?.name || "Unknown",
    temperature: tempC,
    viscosity: getViscosity(material, tempC),
    conductivity: getThermalConductivity(material, tempC),
  };
}

// --- Export materials list for dropdowns ---
export function getAvailableMaterials(): string[] {
  return Object.keys(materials);
}
