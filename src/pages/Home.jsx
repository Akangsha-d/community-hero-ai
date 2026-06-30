export default function Home({ issues, setPage }) {
  const resolved = issues.filter(i => i.status === 'Resolved').length
  const critical = issues.filter(i => i.severity === 'Critical').length
  const totalVerifications = issues.reduce((sum, i) => sum + i.verifications, 0)

  return (
    <div className="page">
      <div style={{ textAlign: 'center', padding: '40px 0 32px' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🦸</div>
        <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#6366f1', marginBottom: '10px' }}>
          Community Hero AI
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '560px', margin: '0 auto 32px' }}>
          AI-powered civic issue reporting. Report, verify, track, and resolve
          local infrastructure problems together.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => setPage('report')}
            style={{ fontSize: '16px', padding: '14px 28px' }}>
            📸 Report an Issue
          </button>
          <button className="btn" onClick={() => setPage('tracker')}
            style={{ fontSize: '16px', padding: '14px 28px', background: '#1e293b', color: '#e2e8f0', border: '1px solid #334155' }}>
            🔗 Track Issues
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid-4" style={{ marginBottom: '32px' }}>
        {[
          { label: 'Total Issues', value: issues.length, icon: '📋', color: '#6366f1' },
          { label: 'Resolved', value: resolved, icon: '✅', color: '#10b981' },
          { label: 'Critical', value: critical, icon: '🚨', color: '#ef4444' },
          { label: 'Verifications', value: totalVerifications, icon: '👥', color: '#f59e0b' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{s.icon}</div>
            <div style={{ fontSize: '32px', fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ color: '#94a3b8', fontSize: '14px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Issues */}
      <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>🔥 Recent Issues</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {issues.slice(0, 4).map(issue => (
          <div key={issue.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ fontSize: '28px' }}>
              {issue.category === 'Pothole' ? '🕳️' :
               issue.category === 'Garbage Dump' ? '🗑️' :
               issue.category === 'Broken Streetlight' ? '💡' :
               issue.category === 'Water Leakage' ? '💧' : '⚠️'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{issue.category}</div>
              <div style={{ color: '#94a3b8', fontSize: '13px' }}>{issue.location}</div>
            </div>
            <span className={`badge badge-${issue.severity.toLowerCase()}`}>{issue.severity}</span>
            <span style={{
              padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
              background: issue.status === 'Resolved' ? '#064e3b' : issue.status === 'In Progress' ? '#1e3a5f' : '#1e293b',
              color: issue.status === 'Resolved' ? '#6ee7b7' : issue.status === 'In Progress' ? '#93c5fd' : '#94a3b8',
            }}>{issue.status}</span>
          </div>
        ))}
      </div>

      {/* How it works */}
      <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '32px 0 16px' }}>⚡ How It Works</h2>
      <div className="grid-4">
        {[
          { step: '1', icon: '📸', title: 'Report', desc: 'Upload photo, Gemini AI auto-detects the issue' },
          { step: '2', icon: '🤖', title: 'AI Analysis', desc: 'Categorizes, scores severity, detects duplicates' },
          { step: '3', icon: '👥', title: 'Community Verifies', desc: 'Nearby residents confirm and upvote' },
          { step: '4', icon: '✅', title: 'Gets Resolved', desc: 'Authorities act, FixChain tracks every step' },
        ].map(s => (
          <div key={s.step} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{s.icon}</div>
            <div style={{ fontWeight: 700, marginBottom: '6px' }}>{s.title}</div>
            <div style={{ color: '#94a3b8', fontSize: '13px' }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}