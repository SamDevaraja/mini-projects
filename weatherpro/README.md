# WeatherPro – Real-Time Weather Forecast App

A modern, responsive web application that delivers real-time weather information and short-term forecasts for any city worldwide. Built with vanilla JavaScript and integrated with a reliable weather API, WeatherPro offers a clean, intuitive user interface for accessing accurate meteorological data.

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Application Flow](#application-flow)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Features

- **City Search**: Enter any city name to retrieve weather data.
- **Real-Time Data**: Displays current temperature, weather conditions, humidity, and wind speed.
- **5-Day Forecast**: Provides a detailed forecast for the upcoming days.
- **Live Date and Time**: Shows the current date and time.
- **Error Handling**: Graceful handling of invalid inputs and API errors.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Minimal UI**: Black-themed interface with accent colors for a sleek look.

## Screenshots

### Home Screen
![Home Screen](screenshots/home.png)

### Current Weather & 5-Day Forecast
![Weather & Forecast](screenshots/weather-forecast.png)

### Error Handling
![Error Handling](screenshots/error.png)

## Technologies Used

- **HTML5**: For semantic markup and structure.
- **CSS3**: For styling and responsive design.
- **JavaScript (ES6)**: For application logic, DOM manipulation, and API integration.
- **WeatherAPI**: External API for fetching weather and forecast data.

## Project Structure

```
weather-app/
├── index.html          # Main HTML file
├── style.css           # Stylesheet for UI
├── script.js           # JavaScript logic
├── README.md           # Project documentation
└── screenshots/        # Screenshots folder
    ├── home.png
    ├── weather-forecast.png
    └── error.png
```

## Prerequisites

- A modern web browser (e.g., Chrome, Firefox, Safari).
- Internet connection for API access.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/weatherpro.git
   ```

2. Navigate to the project directory:
   ```bash
   cd weatherpro
   ```

3. Open `index.html` in your web browser.

No additional dependencies or installations are required.

## Usage

1. Launch the application by opening `index.html` in a web browser.
2. Enter a city name in the search field.
3. View the current weather and 5-day forecast displayed on the page.
4. The app handles errors gracefully if the city is not found or if there are API issues.

## Application Flow

1. User inputs a city name.
2. Application sends a request to the WeatherAPI using the Fetch API.
3. Response is validated and parsed.
4. Weather data is rendered dynamically on the page.
5. Forecast cards are generated programmatically.
6. Error messages are shown for invalid inputs or failed requests.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## License

This project is open for learning, demonstration, and personal use.

## Author

**Sam Devaraja J**

For questions or feedback, feel free to reach out.
