export default function Dashboard({ issues, updateIssueStatus }) {
  const stats = {
    total: issues.length,
    resolved: issues.filter(i => i.status === 'Resolved').length,
    inProgress: issues.filter(i => i.status === 'In Progress').length,
    critical: issues.filter(i => i.severity === 'Critical').length,
  }

  const byDept = issues.reduce((acc, i) => {
    acc[i.department] = (acc[i.department] || 0) + 1
    return acc
  }, {})

  const statuses = ['Reported', 'AI Categorized', 'Assigned', 'In Progress', 'Resolved']

  return (
    <div className="page">
      <h1 className="page-title">📊 Authority Dashboard</h1>
      <p className="page-sub">Smart task allocation, live issue map and department analytics.</p>

      <div className="grid-4" style={{ marginBottom: '28px' }}>
        {[
          { label: 'Total Issues', value: stats.total, color: '#6366f1', icon: '📋' },
          { label: 'Resolved', value: stats.resolved, color: '#10b981', icon: '✅' },
          { label: 'In Progress', value: stats.inProgress, color: '#3b82f6', icon: '🔧' },
          { label: 'Critical', value: stats.critical, color: '#ef4444', icon: '🚨' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px' }}>{s.icon}</div>
            <div style={{ fontSize: '32px', fontWeight: 800, color: s.color, margin: '4px 0' }}>{s.value}</div>
            <div style={{ color: '#94a3b8', fontSize: '13px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Issue Management */}
        <div>
          <h2 style={{ fontWeight: 700, marginBottom: '14px' }}>🎯 Smart Task Allocation</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {issues.sort((a, b) => b.priorityScore - a.priorityScore).map(issue => (
              <div key={issue.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div>
                    <span style={{ fontWeight: 700 }}>{issue.category}</span>
                    <span className={`badge badge-${issue.severity.toLowerCase()}`} style={{ marginLeft: '8px' }}>{issue.severity}</span>
                  </div>
                  <span style={{ color: '#6366f1', fontWeight: 700 }}>{issue.priorityScore}</span>
                </div>
                <div style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '10px' }}>
                  📍 {issue.location} · 🏛️ {issue.department}
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>Status:</span>
                  <select value={issue.status} onChange={e => updateIssueStatus(issue.id, e.target.value)}
                    style={{ fontSize: '12px', padding: '4px 8px', width: 'auto' }}>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Stats + Insights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h2 style={{ fontWeight: 700, marginBottom: '14px' }}>🏛️ Department Load</h2>
            <div className="card">
              {Object.entries(byDept).map(([dept, count]) => (
                <div key={dept} style={{ marginBottom: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                    <span>{dept}</span>
                    <span style={{ color: '#94a3b8' }}>{count} issues</span>
                  </div>
                  <div style={{ height: '6px', background: '#334155', borderRadius: '3px' }}>
                    <div style={{
                      height: '100%', borderRadius: '3px', background: '#6366f1',
                      width: `${(count / issues.length) * 100}%`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontWeight: 700, marginBottom: '14px' }}>🔮 Predictive Insights</h2>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { area: 'MG Road Stretch', risk: 'High', reason: '3 pothole reports in 2 weeks', icon: '🕳️' },
                { area: 'Sector 4 Market', risk: 'Medium', reason: 'Garbage complaints increasing', icon: '🗑️' },
                { area: 'Civil Lines', risk: 'High', reason: 'Water leakage history', icon: '💧' },
              ].map(p => (
                <div key={p.area} style={{ display: 'flex', gap: '12px', padding: '10px', background: '#0f172a', borderRadius: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{p.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '13px' }}>{p.area}</div>
                    <div style={{ color: '#94a3b8', fontSize: '12px' }}>{p.reason}</div>
                  </div>
                  <span className={`badge badge-${p.risk.toLowerCase()}`} style={{ marginLeft: 'auto', alignSelf: 'center' }}>{p.risk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}