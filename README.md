# 🌦️ Weather Information Portal

A simple and responsive Weather App built using **React (Vite)** and **Material UI**, which allows users to search for any city and get real-time weather details.

---

## 🚀 Features

* 🔍 Search weather by city name
* 🌡️ Displays temperature, min & max temperature
* 💧 Shows humidity levels
* 🤒 “Feels like” temperature
* 🌥️ Weather description (e.g., haze, clear, cloudy)
* 🎨 Clean UI using Material UI components

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **UI Library:** Material UI (MUI)
* **API:** OpenWeatherMap API
* **Language:** JavaScript (ES6+), CSS

---

## 📂 Project Structure

```
Weather-Information-Portal/
│── public/
│── src/
│   │── components/
│   │   ├── SearchBox.jsx
│   │   ├── InfoBox.jsx
│   │
│   │── App.jsx
│   │── main.jsx
│   │── App.css
│   │── index.css
│
│── index.html
│── package.json
│── vite.config.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```
git clone <your-repo-url>
```

2. Navigate to the project folder:

```
cd Weather-Information-Portal
```

3. Install dependencies:

```
npm install
```

4. Run the development server:

```
npm run dev
```

---

## 🔑 API Setup

This project uses the **OpenWeatherMap API**.

* Get your API key from: https://openweathermap.org/api
* Replace API key in `SearchBox.jsx`:

```js
const API_KEY = "your_api_key_here";
```

---

## 🧠 How It Works

1. User enters a city name in the search box
2. App sends a request to OpenWeatherMap API
3. Data is fetched and processed
4. Weather details are passed to `InfoBox` component
5. UI updates dynamically with new weather data

---

## 📸 UI Components

### 🔎 SearchBox

* Takes user input
* Calls API
* Sends data to parent component

### 📊 InfoBox

* Displays weather details
* Uses Material UI Card

---

## 🐞 Known Issues

* Incorrect city name may cause API error
* No error handling UI yet (can be improved)

---

## 🔮 Future Improvements

* ❗ Add error handling UI
* 📍 Add current location weather
* 🌙 Dark mode support
* 📅 Forecast for upcoming days

---

## 🙌 Author

Developed by **md aman shaikh**

---

## 📜 License

This project is open-source and free to use.

