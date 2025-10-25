# **App Name**: Soil Porosity Sensor

## Core Features:

- Firebase Configuration: Allow users to input their Firebase project ID and establish a connection with a 'Connect' button and display a connection status indicator.
- Real-time Data Fetching: Fetch sensor data from Firebase Realtime Database using the REST API. Automatically update the dashboard as new data is added.
- Soil Moisture Chart: Visualize soil moisture percentage over time using a line chart. Display the last 50-100 readings.
- Temperature and Humidity Chart: Display temperature and humidity over time using a dual Y-axis line chart.  Display the last 50-100 readings.
- Data Table Display: Show all sensor readings in a scrollable table with columns for datetime, temperature, humidity, soil_moisture_percent, and soil_moisture_raw. Display most recent readings at the top and provide pagination or virtual scrolling.
- CSV Export: Enable exporting all Firebase data to a CSV file with appropriate headers (timestamp, datetime, temperature, humidity, soil_moisture_percent, soil_moisture_raw). Use the file naming format sensor_data_YYYYMMDD_HHMMSS.csv.
- Data Purge: Enable to 'Clear All Data' to delete data from the Firestore Database after an intermediate confirmation message.

## Style Guidelines:

- Primary color: Red (#FF0000) to represent data focus.
- Background color: White (#FFFFFF) for a clean theme.
- Accent color: Blue (#0000FF) to highlight important actions and interactive elements.
- Body font: 'PT Sans', a humanist sans-serif suitable for body text
- Headline font: 'Space Grotesk', a sans-serif suitable for short lines of text.
- Use clear, outlined icons to represent different sensor parameters (temperature, humidity, etc.).
- Card-based layout for each section, using CSS Grid or Flexbox for responsiveness.
- Smooth transitions when data updates and subtle loading animations.