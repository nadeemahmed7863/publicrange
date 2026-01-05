const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware to parse JSON data
app.use(express.json());
app.use(express.static(__dirname)); // Serves your HTML/CSS/JS files

// The endpoint that receives the location
app.post('/receive-location', (req, res) => {
    const { latitude, longitude, time } = req.body;
    const logEntry = `Time: ${time} | Lat: ${latitude}, Lon: ${longitude}\n`;

    // Save the location to a text file on your server
    fs.appendFile('locations.txt', logEntry, (err) => {
        if (err) {
            console.error("Failed to save location:", err);
            return res.status(500).send("Error saving data");
        }
        console.log("New location received and saved!");
        res.status(200).send("Location received");
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});