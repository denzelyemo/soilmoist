"use client";

import { format } from "date-fns";
import type { SensorData } from "./types";

// Helper to generate a random number within a range
const randomInRange = (min: number, max: number, decimals: number = 2) => {
  const str = (Math.random() * (max - min) + min).toFixed(decimals);
  return parseFloat(str);
};

// Generates a single mock sensor data reading
export const generateMockData = (): SensorData => {
  const now = new Date();
  const temperature = randomInRange(15, 35);
  const humidity = randomInRange(40, 70);
  const soil_moisture_raw = randomInRange(300, 700, 0);
  // Simple inverse relationship for moisture percentage
  const soil_moisture_percent = randomInRange(
    100 - (soil_moisture_raw / 1023) * 100 - 10,
    100 - (soil_moisture_raw / 1023) * 100
  );

  return {
    timestamp: now.getTime(),
    datetime: format(now, "yyyy-MM-dd HH:mm:ss"),
    temperature,
    humidity,
    soil_moisture_percent: Math.max(0, Math.min(100, soil_moisture_percent)),
    soil_moisture_raw,
  };
};

// Exports an array of sensor data to a CSV file
export const exportToCsv = (data: SensorData[]) => {
  if (data.length === 0) {
    return;
  }

  const headers = [
    "timestamp",
    "datetime",
    "temperature",
    "humidity",
    "soil_moisture_percent",
    "soil_moisture_raw",
  ];
  
  const csvRows = [
    headers.join(","),
    ...data.map((row) =>
      [
        row.timestamp,
        `"${row.datetime}"`,
        row.temperature,
        row.humidity,
        row.soil_moisture_percent,
        row.soil_moisture_raw,
      ].join(",")
    ),
  ];

  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  
  const link = document.createElement("a");
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    const timestamp = format(new Date(), "yyyyMMdd_HHmmss");
    link.setAttribute("href", url);
    link.setAttribute("download", `sensor_data_${timestamp}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
