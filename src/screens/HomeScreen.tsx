// src/screens/HomeScreen.tsx

import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { getMaterialProperties, getAvailableMaterials } from "../utils/physicsCalculator";
import { useRouter } from "expo-router";
const router = useRouter();

export default function HomeScreen() {
  const [temperature, setTemperature] = useState<string>("");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("water");
  const [result, setResult] = useState<any>(null);

  const materials = getAvailableMaterials();

  const handleCalculate = () => {
    const tempC = parseFloat(temperature);
    if (isNaN(tempC)) {
      alert("Please enter a valid temperature");
      return;
    }
    const res = getMaterialProperties(selectedMaterial, tempC);
    setResult(res);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={() => router.push("/graph")} style={styles.button}>
  <Text style={styles.buttonText}>View Graph</Text>
</TouchableOpacity>
      <Text style={styles.title}>Temperature-Based Calculator</Text>
      <Text style={styles.subtitle}>
        Predict Viscosity & Thermal Conductivity
      </Text>

      {/* --- Material Selection --- */}
      <Text style={styles.label}>Select Material:</Text>
      <View style={styles.materialContainer}>
        {materials.map((mat) => (
          <TouchableOpacity
            key={mat}
            style={[
              styles.materialButton,
              selectedMaterial === mat && styles.selectedMaterial,
            ]}
            onPress={() => setSelectedMaterial(mat)}
          >
            <Text
              style={[
                styles.materialText,
                selectedMaterial === mat && styles.selectedText,
              ]}
            >
              {mat.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* --- Temperature Input --- */}
      <Text style={styles.label}>Enter Temperature (°C):</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 25"
        keyboardType="numeric"
        value={temperature}
        onChangeText={setTemperature}
        onSubmitEditing={handleCalculate}    // 👈 This triggers when Enter/Return is pressed
        returnKeyType="done"                 // 👈 Makes the Enter button look like “Done”
      />

      {/* --- Calculate Button --- */}
      <TouchableOpacity style={styles.button} onPress={handleCalculate}>
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>

      {/* --- Result Display --- */}
      {result && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Results for {result.material}</Text>
          <Text style={styles.resultText}>
            🌡 Temperature: {result.temperature.toFixed(2)} °C
          </Text>
          <Text style={styles.resultText}>
            🧊 Viscosity: {result.viscosity.toFixed(7)} Pa·s
          </Text>
          <Text style={styles.resultText}>
            🔥 Thermal Conductivity: {result.conductivity.toFixed(4)} W/m·K
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f7f9fc",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e3a8a",
    marginTop: 40,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#475569",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: "#334155",
    alignSelf: "flex-start",
    marginTop: 15,
    marginBottom: 6,
  },
  materialContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 10,
  },
  materialButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#94a3b8",
  },
  selectedMaterial: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  materialText: {
    fontSize: 14,
    color: "#1e293b",
  },
  selectedText: {
    color: "#fff",
    fontWeight: "600",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#94a3b8",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resultContainer: {
    backgroundColor: "#e0f2fe",
    borderRadius: 10,
    padding: 20,
    marginTop: 25,
    width: "100%",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
    color: "#1e40af",
  },
  resultText: {
    fontSize: 15,
    color: "#0f172a",
    marginBottom: 4,
  },
});
