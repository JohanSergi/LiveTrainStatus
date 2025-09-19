import React, { useEffect, useState } from 'react';
import './App.css'

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://indian-railway-irctc.p.rapidapi.com/api/trains/v1/train/status";

  const station1 = {
        "stationCode": "CSMT",
        "stationName": "C Shivaji Mah T",
        "arrivalTime": "--",
        "departureTime": "05:10",
        "routeNumber": "1",
        "haltTime": "--",
        "distance": "0",
        "dayCount": "1",
        "stnSerialNumber": "1",
        "boardingDisabled": "false",
        "actual_arrival_date": "20250919",
        "actual_departure_date": "20250919",
        "actual_arrival_time": "--",
        "actual_departure_time": "05:10",
        "expected_platform": "-"
  }
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${API_URL}?departure_date=20250919&isH5=true&client=web&train_number=12051`, {
          method: "GET",
          headers: {
            "x-rapidapi-key": "d3e1813a75msh38daf7b6795df1cp1a847djsnc7b0f1ea4f19", // your key
            "x-rapidapi-host": "indian-railway-irctc.p.rapidapi.com",
            "x-rapid-api": "rapid-api-database"
          }
        });

        if (!response.ok) throw new Error("Network response was not ok");

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="app">
      <h1>Train Status</h1>

      <div className="search">
        <input 
          placeholder="Enter Train Number"
        /> 
      </div>
      <div className="search">
        <input 
          placeholder="Enter Departure date"
        /> 
      </div>
      
      <div className="search_button">
        <img src="https://raw.githubusercontent.com/gist/adrianhajdin/997a8cdf94234e889fa47be89a4759f1/raw/f13e5a9a0d1e299696aa4a0fe3a0026fa2a387f7/search.svg"
          alt="search"
          // onClick={() => ()}
        />
      </div>
      <div className="container">
        <div className="movie">
          <div>
            <p>{station1.actual_departure_time}</p>
          </div>
          <div>
            <span>{}</span>
            <h3>{station1.stationName}</h3>
          </div>
        </div>
      </div>
      
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default App;
