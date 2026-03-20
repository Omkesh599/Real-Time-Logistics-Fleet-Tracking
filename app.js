// App.js
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    setInterval(() => {
      axios.get("http://localhost:5000/vehicles")
        .then(res => setVehicles(res.data));
    }, 2000);
  }, []);

  return (
    <div>
      <h2>Fleet Tracking</h2>
      {vehicles.map(v => (
        <div key={v.vehicleId}>
          Vehicle: {v.vehicleId} | Lat: {v.lat} | Lng: {v.lng}
        </div>
      ))}
    </div>
  );
}

export default App;