import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { getMaterialProperties } from "../utils/physicsCalculator";

const screenWidth = Dimensions.get("window").width;

export default function GraphScreen() {
  const [dataPoints, setDataPoints] = useState<{ temp: number; viscosity: number; conductivity: number }[]>([]);

  useEffect(() => {
    const material = "water"; // default material
    const temps = Array.from({ length: 10 }, (_, i) => 10 + i * 5); // 10°C to 55°C
    const points = temps.map((t) => {
      const res = getMaterialProperties(material, t);
      return { temp: t, viscosity: res.viscosity, conductivity: res.conductivity };
    });
    setDataPoints(points);
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Viscosity vs Temperature (Water)</Text>

      {/* --- Viscosity Graph --- */}
      <LineChart
        data={{
          labels: dataPoints.map((p) => p.temp.toString()),
          datasets: [{ data: dataPoints.map((p) => p.viscosity * 1000) }], // scaled for readability
        }}
        width={screenWidth - 20}
        height={220}
        yAxisSuffix=" mPa·s"
        yAxisInterval={1}
        chartConfig={{
          backgroundColor: "#1e3a8a",
          backgroundGradientFrom: "#2563eb",
          backgroundGradientTo: "#60a5fa",
          decimalPlaces: 3,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: () => "#fff",
          propsForDots: { r: "4" },
        }}
        style={styles.chart}
      />

      {/* --- Thermal Conductivity Graph --- */}
      <Text style={styles.title}>Thermal Conductivity vs Temperature (Water)</Text>
      <LineChart
        data={{
          labels: dataPoints.map((p) => p.temp.toString()),
          datasets: [{ data: dataPoints.map((p) => p.conductivity) }],
        }}
        width={screenWidth - 20}
        height={220}
        yAxisSuffix=" W/m·K"
        yAxisInterval={1}
        chartConfig={{
          backgroundColor: "#15803d",
          backgroundGradientFrom: "#16a34a",
          backgroundGradientTo: "#86efac",
          decimalPlaces: 3,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: () => "#fff",
          propsForDots: { r: "4" },
        }}
        style={styles.chart}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "#f0f9ff",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e3a8a",
    marginVertical: 10,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 10,
  },
});
