function WeatherApp() {
  const [coords, setCoords] = React.useState(null);
  const [weather, setWeather] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lon: longitude });
        fetchWeather(latitude, longitude);
      },
      (error) => {
        alert("Unable to retrieve location: " + error.message);
        setLoading(false);
      }
    );
  };

  const fetchWeather = async (lat, lon) => {
    try {
      const res = await axios.post("http://localhost:5000/api/weather", {lat, lon});
      setWeather(res.data);
    } catch (err) {
      console.error("Error fetching weather:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-96 text-center">
      <h1 className="text-2xl font-bold mb-4 text-blue-600">🌤️ Weather App</h1>

      <button
        onClick={getLocation}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Get My Location Weather
      </button>

      {loading && <p className="mt-4 text-gray-500">Loading...</p>}

      {coords && (
        <p className="mt-2 text-sm text-gray-600">
          📍 Latitude: {coords.lat.toFixed(3)}, Longitude: {coords.lon.toFixed(3)}
        </p>
      )}

      {weather && (
        <div className="mt-4 bg-gray-50 p-4 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-800">
            {weather.address}
          </h2>
          <p className="text-gray-700">
            🌡️ {weather.currentConditions.temp}°C
          </p>
          <p className="text-gray-500">
            {weather.currentConditions.conditions}
          </p>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<WeatherApp />);
