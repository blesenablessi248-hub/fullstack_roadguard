import axios from 'axios';

export default function Dashboard({ incidents, fetchIncidents, user, apiUrl }) {
  const handleResolve = async (id) => {
    try {
      await axios.patch(`${apiUrl}/${id}/resolve`);
      fetchIncidents();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '32px 24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ color: '#0f172a' }}>📊 Incident Management Dashboard</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Logged in as <strong>{user?.name}</strong> ({user?.role?.toUpperCase()})
          </p>
        </div>
      </div>

      <div style={{ overflowX: 'auto', background: 'white', borderRadius: '10px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#1e293b', color: 'white' }}>
              <th style={{ padding: '12px 16px' }}>Hazard Title</th>
              <th style={{ padding: '12px 16px' }}>Category</th>
              <th style={{ padding: '12px 16px' }}>Coordinates</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              {user?.role === 'admin' && <th style={{ padding: '12px 16px' }}>Admin Action</th>}
            </tr>
          </thead>
          <tbody>
            {incidents.map((item) => (
              <tr key={item._id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '12px 16px' }}>
                  <strong>{item.title}</strong>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{item.description}</div>
                </td>
                <td style={{ padding: '12px 16px' }}>{item.category}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.85rem' }}>
                  {item.lat.toFixed(4)}, {item.lng.toFixed(4)}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <span className={`badge ${item.status}`}>{item.status}</span>
                </td>
                {user?.role === 'admin' && (
                  <td style={{ padding: '12px 16px' }}>
                    {item.status === 'Pending' ? (
                      <button className="resolve-btn" style={{ marginTop: 0 }} onClick={() => handleResolve(item._id)}>
                        ✓ Mark Resolved
                      </button>
                    ) : (
                      <span style={{ color: '#22c55e', fontSize: '0.85rem', fontWeight: '600' }}>Completed</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}