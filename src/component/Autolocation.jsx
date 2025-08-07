import React, { useEffect, useState } from 'react';
// import { FaMapMarkerAlt } from 'react-icons/fa';

const AutoLocation = () => {
  const [city, setCity] = useState('Detecting...');
  const [time, setTime] = useState('');

  // Fetch City
  useEffect(() => {
    if (!navigator.geolocation) {
      setCity('Geolocation not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();

          const detectedCity =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            'Unknown';
          setCity(detectedCity);
        } catch (error) {
          console.error('Error fetching location:', error);
          setCity('Unable to fetch');
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setCity('Location blocked');
      }
    );
  }, []);

  // Fetch Time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setTime(formatted);
    };

    updateTime(); // initial call
    const interval = setInterval(updateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="d-flex flex-column align-items-start text-dark">
      <div className="d-flex align-items-center fw-semibold">
        <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248.18 513.23"
        style={{ width: '18px', marginRight: '10px' }} fill="currentColor"
        >
          <title>Location</title>
          <path d="M509.74,769.41c-4.5-2.83-6-6.85-6-12.18q.18-126.72.09-253.43a21.76,21.76,0,0,1,17.84,0q0,126.72.09,253.43c0,5.33-1.5,9.35-6,12.18Z" transform="translate(-388.5 -256.18)"/>
          <path
            d="M521.67,503.8H503.83c-29.72-2.91-56.13-13.67-77.26-35-35.1-35.46-46.54-78.11-31.76-125.6,14.72-47.31,48.14-76.28,97-85.06,70.31-12.61,136.21,37.31,144.06,107.9A124.18,124.18,0,0,1,531.59,502.51C528.3,503,525,503.37,521.67,503.8Z"
            transform="translate(-388.5 -256.18)"
            style={{ fill: "#dc352e" }}
          />
          <path
            d="M494.75,344.83c0,14.82-12,27-26.74,26.42s-26.09-11.6-26.09-26.34c0-14.48,9.85-26.69,27-26.68C483.53,318.24,494.76,329.84,494.75,344.83Z"
            transform="translate(-388.5 -256.18)"
            style={{ fill: "#f66363" }}
          />
        </svg>
        <div className="d-flex flex-column">
          {city}
        <small className="text-muted">{time}</small>
        </div>
        
      </div>
      
    </div>
  );
};

export default AutoLocation;
