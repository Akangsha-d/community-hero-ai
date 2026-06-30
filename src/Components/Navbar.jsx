export default function Navbar({ page, setPage }) {
  const links = [
    { id: 'home', label: '🏠 Home' },
    { id: 'report', label: '📸 Report Issue' },
    { id: 'tracker', label: '🔗 FixChain' },
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'leaderboard', label: '🏆 Leaderboard' },
  ]

  return (
    <nav style={{
      background: '#1e293b',
      borderBottom: '1px solid #334155',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flexWrap: 'wrap',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{ fontWeight: 800, fontSize: '18px', color: '#6366f1', padding: '16px 16px 16px 0', marginRight: '12px' }}>
        Community Hero AI
      </div>
      {links.map(l => (
        <button key={l.id} onClick={() => setPage(l.id)}
          style={{
            background: page === l.id ? '#6366f1' : 'transparent',
            color: page === l.id ? 'white' : '#94a3b8',
            border: 'none', cursor: 'pointer',
            padding: '8px 14px', borderRadius: '8px',
            fontSize: '14px', fontWeight: 600,
            transition: 'all 0.2s',
          }}>
          {l.label}
        </button>
      ))}
    </nav>
  )
}