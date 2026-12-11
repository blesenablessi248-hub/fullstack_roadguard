import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';

function LocationPicker({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

function MapRecenter({ coords }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([coords.lat, coords.lng], 16);
  }, [coords, map]);
  return null;
}

export default function MapPage({ incidents, fetchIncidents, user, apiUrl }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Pothole');
  const [description, setDescription] = useState('');
  const [coords, setCoords] = useState({ lat: 15.3647, lng: 75.1240 });
  const [locating, setLocating] = useState(false);

  const handleUseLiveLocation = () => {
    if (!navigator.geolocation) return alert('Geolocation not supported.');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
      },
      () => {
        setLocating(false);
        alert('Unable to access GPS. Please allow location access in your browser.');
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return alert('Please enter a hazard title');
    try {
      await axios.post(apiUrl, { title, category, description, lat: coords.lat, lng: coords.lng });
      setTitle('');
      setDescription('');
      fetchIncidents();
    } catch {
      alert('Failed to submit report');
    }
  };

  return (
    <div className="main-grid">
      <aside className="sidebar">
        {user ? (
          <form className="form-card" onSubmit={handleSubmit}>
            <h3>Report a Road Hazard</h3>
            <input type="text" placeholder="Title (e.g., Deep Pothole near BVB)" value={title} onChange={(e) => setTitle(e.target.value)} required />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Pothole">🕳️ Pothole</option>
              <option value="Accident">🚨 Accident</option>
              <option value="Waterlogging">🌊 Waterlogging</option>
              <option value="Roadblock">🚧 Roadblock</option>
            </select>
            <textarea rows="2" placeholder="Short description..." value={description} onChange={(e) => setDescription(e.target.value)} />
            <button
              type="button"
              onClick={handleUseLiveLocation}
              disabled={locating}
              style={{ width: '100%', padding: '8px', marginBottom: '8px', background: '#0f172a', color: '#38bdf8', border: '1px solid #38bdf8', borderRadius: '6px', fontWeight: '600', cursor: 'pointer' }}
            >
              {locating ? '📡 Detecting GPS...' : '🎯 Use My Live GPS Location'}
            </button>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '10px' }}>
              📍 Selected Pin: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </p>
            <button className="btn" type="submit">Submit Report</button>
          </form>
        ) : (
          <div className="form-card" style={{ textAlign: 'center' }}>
            <p style={{ marginBottom: '10px', color: '#334155' }}>Want to report a road hazard?</p>
            <Link to="/login" className="btn" style={{ display: 'inline-block', textDecoration: 'none' }}>
              Login to Report
            </Link>
          </div>
        )}

        <h3 style={{ marginBottom: '10px' }}>Live Alerts ({incidents.length})</h3>
        {incidents.map((item) => (
          <div key={item._id} className={`incident-card ${item.status}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>{item.title}</strong>
              <span className={`badge ${item.status}`}>{item.status}</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#334155', margin: '4px 0' }}>
              {item.category} — {item.description}
            </p>
          </div>
        ))}
      </aside>

      <main className="map-container">
        <MapContainer center={[15.3647, 75.1240]} zoom={14} style={{ height: '100%', width: '100%' }}>
          <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationPicker onSelect={setCoords} />
          <MapRecenter coords={coords} />
          <Marker position={[coords.lat, coords.lng]}>
            <Popup>📍 Selected Hazard Location</Popup>
          </Marker>
          {incidents.map((item) => (
            <Marker key={item._id} position={[item.lat, item.lng]}>
              <Popup>
                <strong>{item.title}</strong> ({item.category})<br />
                {item.description}<br />
                Status: <b>{item.status}</b>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </main>
    </div>
  );
}