import { Link } from 'react-router-dom';

export default function Home({ incidents, user }) {
  const pendingCount = incidents.filter((i) => i.status === 'Pending').length;
  const resolvedCount = incidents.filter((i) => i.status === 'Resolved').length;

  return (
    <div style={{ padding: '40px 24px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Hero Banner */}
      <div style={{ background: '#0f172a', color: 'white', padding: '48px 32px', borderRadius: '14px', textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.2rem', color: '#38bdf8', marginBottom: '12px' }}>
          🛡️ Smarter, Safer Roads with RoadGuard
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#cbd5e1', maxWidth: '650px', margin: '0 auto 24px' }}>
          Report real-time potholes, accidents, waterlogging, and roadblocks with live GPS coordinates—helping commuters stay safe and authorities act faster.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <Link to="/map" style={{ padding: '12px 24px', background: '#0284c7', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
            🗺️ Open Live Hazard Map
          </Link>
          {!user ? (
            <Link to="/login" style={{ padding: '12px 24px', background: '#1e293b', color: '#38bdf8', border: '1px solid #38bdf8', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
              🔐 Login / Register
            </Link>
          ) : (
            <Link to="/dashboard" style={{ padding: '12px 24px', background: '#22c55e', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold' }}>
              📊 Go to Dashboard
            </Link>
          )}
        </div>
      </div>

      {/* Live Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '36px' }}>
        <div style={{ background: 'white', padding: '24px', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)', textAlign: 'center', borderTop: '4px solid #0284c7' }}>
          <h2 style={{ fontSize: '2rem', color: '#0f172a' }}>{incidents.length}</h2>
          <p style={{ color: '#64748b', fontWeight: '600' }}>Total Hazards Reported</p>
        </div>
        <div style={{ background: 'white', padding: '24px', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)', textAlign: 'center', borderTop: '4px solid #ef4444' }}>
          <h2 style={{ fontSize: '2rem', color: '#ef4444' }}>{pendingCount}</h2>
          <p style={{ color: '#64748b', fontWeight: '600' }}>Active / Pending Alerts</p>
        </div>
        <div style={{ background: 'white', padding: '24px', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)', textAlign: 'center', borderTop: '4px solid #22c55e' }}>
          <h2 style={{ fontSize: '2rem', color: '#22c55e' }}>{resolvedCount}</h2>
          <p style={{ color: '#64748b', fontWeight: '600' }}>Hazards Resolved</p>
        </div>
      </div>

      {/* How It Works */}
      <h2 style={{ marginBottom: '16px', color: '#0f172a' }}>How RoadGuard Works</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '18px' }}>
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <h3>1. Pin or Auto-Detect GPS</h3>
          <p style={{ color: '#475569', fontSize: '0.92rem', marginTop: '6px' }}>
            Click anywhere on the interactive map or use one-click Live GPS to capture exact hazard coordinates.
          </p>
        </div>
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <h3>2. Alert Commuters</h3>
          <p style={{ color: '#475569', fontSize: '0.92rem', marginTop: '6px' }}>
            Submitted reports immediately appear on the public map so nearby drivers can avoid dangerous spots.
          </p>
        </div>
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
          <h3>3. Admin Verification</h3>
          <p style={{ color: '#475569', fontSize: '0.92rem', marginTop: '6px' }}>
            Municipal & traffic admins review alerts on their dashboard and mark hazards resolved once repaired.
          </p>
        </div>
      </div>
    </div>
  );
}