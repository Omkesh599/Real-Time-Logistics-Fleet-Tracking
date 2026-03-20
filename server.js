// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let vehicles = [];

// Update vehicle location
app.post("/update-location", (req, res) => {
    const { vehicleId, lat, lng } = req.body;

    const vehicle = vehicles.find(v => v.vehicleId === vehicleId);

    if (vehicle) {
        vehicle.lat = lat;
        vehicle.lng = lng;
    } else {
        vehicles.push({ vehicleId, lat, lng });
    }

    res.json({ message: "Location updated" });
});

// Get all vehicles
app.get("/vehicles", (req, res) => {
    res.json(vehicles);
});

app.listen(5000, () => console.log("Server running on port 5000"));