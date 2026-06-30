export default function Leaderboard({ users }) {
  const sorted = [...users].sort((a, b) => b.points - a.points)

  const levels = [
    { name: 'Super Hero', min: 500, icon: '🦸', color: '#f59e0b' },
    { name: 'Community Hero', min: 300, icon: '🏆', color: '#6366f1' },
    { name: 'Guardian', min: 200, icon: '🛡️', color: '#10b981' },
    { name: 'Volunteer', min: 100, icon: '⭐', color: '#3b82f6' },
    { name: 'Citizen', min: 0, icon: '🌱', color: '#94a3b8' },
  ]

  return (
    <div className="page">
      <h1 className="page-title">🏆 Community Heroes</h1>
      <p className="page-sub">Top civic contributors this month. Earn points by reporting and verifying issues.</p>

      {/* Points Guide */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontWeight: 700, marginBottom: '12px' }}>⚡ How to Earn Points</h3>
        <div className="grid-4">
          {[
            { action: 'Report valid issue', pts: '+20', icon: '📸' },
            { action: 'Add evidence', pts: '+15', icon: '📎' },
            { action: 'Verify issue', pts: '+10', icon: '👍' },
            { action: 'Confirm resolved', pts: '+10', icon: '✅' },
          ].map(p => (
            <div key={p.action} style={{ textAlign: 'center', padding: '12px', background: '#0f172a', borderRadius: '8px' }}>
              <div style={{ fontSize: '24px', marginBottom: '4px' }}>{p.icon}</div>
              <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: '18px' }}>{p.pts}</div>
              <div style={{ color: '#94a3b8', fontSize: '12px' }}>{p.action}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
        {sorted.map((user, idx) => (
          <div key={user.id} className="card" style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            border: user.name === 'You' ? '1px solid #6366f1' : '1px solid #334155',
            background: user.name === 'You' ? '#1e1b4b' : '#1e293b',
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%', display: 'flex',
              alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '16px',
              background: idx === 0 ? '#f59e0b' : idx === 1 ? '#94a3b8' : idx === 2 ? '#b45309' : '#334155',
              color: idx < 3 ? '#0f172a' : '#e2e8f0',
            }}>
              {idx < 3 ? ['🥇','🥈','🥉'][idx] : idx + 1}
            </div>
            <div style={{ fontSize: '28px' }}>{user.badge}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{user.name} {user.name === 'You' && <span style={{ color: '#6366f1', fontSize: '12px' }}>(You)</span>}</div>
              <div style={{ color: '#94a3b8', fontSize: '12px' }}>{user.level} · {user.issues} reports · {user.verified} verified</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 800, fontSize: '20px', color: '#f59e0b' }}>{user.points}</div>
              <div style={{ color: '#94a3b8', fontSize: '11px' }}>points</div>
            </div>
          </div>
        ))}
      </div>

      {/* Hero Levels */}
      <h2 style={{ fontWeight: 700, marginBottom: '14px' }}>🎖️ Hero Levels</h2>
      <div className="grid-3">
        {levels.map(l => (
          <div key={l.name} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '6px' }}>{l.icon}</div>
            <div style={{ fontWeight: 700, color: l.color }}>{l.name}</div>
            <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '4px' }}>{l.min}+ points</div>
          </div>
        ))}
      </div>
    </div>
  )
}