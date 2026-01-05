const shareBtn = document.getElementById('shareBtn');
const status = document.getElementById('status');

shareBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        status.innerText = "Geolocation is not supported by your browser.";
        return;
    }

    status.innerText = "Locating...";

    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
            // Sending the data to YOUR server
            const response = await fetch('/receive-location', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    latitude: lat, 
                    longitude: lon,
                    time: new Date().toLocaleString()
                })
            });

            if (response.ok) {
                status.innerText = "Location verified. Thank you!";
            }
        } catch (error) {
            status.innerText = "Error sending location to server.";
            console.error(error);
        }
    }, () => {
        status.innerText = "Unable to retrieve your location. Please allow access.";
    });
});