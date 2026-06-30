export default function IssueTracker({ issues, verifyIssue }) {
  const stages = ['Reported', 'AI Categorized', 'Community Verified', 'Assigned', 'In Progress', 'Resolved']

  function getStageIndex(status) {
    const map = { 'Reported': 0, 'AI Categorized': 1, 'Community Verified': 2, 'Assigned': 3, 'In Progress': 4, 'Resolved': 5 }
    return map[status] ?? 0
  }

  return (
    <div className="page">
      <h1 className="page-title">🔗 FixChain — Issue Tracker</h1>
      <p className="page-sub">Every issue follows a transparent lifecycle. Nothing disappears into a black hole.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {issues.map(issue => (
          <div key={issue.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <span style={{ fontWeight: 700, fontSize: '16px' }}>{issue.category}</span>
                  <span className={`badge badge-${issue.severity.toLowerCase()}`}>{issue.severity}</span>
                  {issue.safetyRisk && <span style={{ background: '#7f1d1d', color: '#fca5a5', padding: '2px 8px', borderRadius: '20px', fontSize: '11px' }}>⚠️ Safety Risk</span>}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>📍 {issue.location} · 📅 {issue.createdAt} · 👤 {issue.reporterName}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#6366f1', fontWeight: 700, fontSize: '18px' }}>{issue.priorityScore}<span style={{ fontSize: '12px', color: '#94a3b8' }}>/100</span></div>
                <div style={{ fontSize: '11px', color: '#94a3b8' }}>Priority Score</div>
              </div>
            </div>

            <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '16px' }}>{issue.description}</p>

            {/* FixChain Progress */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                {stages.map((stage, idx) => {
                  const current = getStageIndex(issue.status)
                  const done = idx <= current
                  return (
                    <div key={stage} style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{
                        width: '24px', height: '24px', borderRadius: '50%', margin: '0 auto 4px',
                        background: done ? '#6366f1' : '#334155',
                        border: idx === current ? '2px solid #818cf8' : 'none',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '10px', color: done ? 'white' : '#64748b',
                      }}>
                        {done ? '✓' : idx + 1}
                      </div>
                      <div style={{ fontSize: '9px', color: done ? '#818cf8' : '#475569', lineHeight: 1.2 }}>
                        {stage}
                      </div>
                    </div>
                  )
                })}
              </div>
              <div style={{ height: '4px', background: '#334155', borderRadius: '2px', marginTop: '4px' }}>
                <div style={{
                  height: '100%', borderRadius: '2px', background: '#6366f1',
                  width: `${(getStageIndex(issue.status) / (stages.length - 1)) * 100}%`,
                  transition: 'width 0.5s',
                }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#94a3b8' }}>
                <span>🏛️ {issue.department}</span>
                <span>👥 {issue.verifications} verifications</span>
                <span>👤 Affects {issue.estimatedAffected}</span>
              </div>
              {issue.status !== 'Resolved' && (
                <button className="btn" onClick={() => verifyIssue(issue.id)}
                  style={{ background: '#1e3a5f', color: '#93c5fd', border: '1px solid #1d4ed8', fontSize: '13px', padding: '6px 14px' }}>
                  👍 Verify (+10 pts)
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}