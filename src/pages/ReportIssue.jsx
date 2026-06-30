import { useState, useRef } from 'react'
import { analyzeIssueImage, detectDuplicate } from '../utils/gemini'

export default function ReportIssue({ issues, addIssue, setPage }) {
  const [image, setImage] = useState(null)
  const [imageBase64, setImageBase64] = useState(null)
  const [imageMime, setImageMime] = useState('image/jpeg')
  const [location, setLocation] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [aiResult, setAiResult] = useState(null)
  const [duplicate, setDuplicate] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef()

  function handleImageChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setImageMime(file.type)
    const reader = new FileReader()
    reader.onload = (ev) => {
      setImage(ev.target.result)
      setImageBase64(ev.target.result.split(',')[1])
    }
    reader.readAsDataURL(file)
  }

  async function handleAnalyze() {
    if (!imageBase64) { setError('Please upload an image first'); return }
    if (!location) { setError('Please enter a location'); return }
    setError('')
    setLoading(true)
    try {
      const result = await analyzeIssueImage(imageBase64, imageMime)
      setAiResult(result)
      const dupCheck = await detectDuplicate(
        { category: result.category, location },
        issues.filter(i => i.status !== 'Resolved')
      )
      setDuplicate(dupCheck)
    } catch (e) {
      setError('AI analysis failed. Check your API key or try another image.')
      console.error(e)
    }
    setLoading(false)
  }

  function handleSubmit() {
    const newIssue = {
      id: Date.now().toString(),
      ...aiResult,
      priorityScore: aiResult.priority_score,
      safetyRisk: aiResult.safety_risk,
      estimatedAffected: aiResult.estimated_affected,
      location,
      reporterName: name || 'Anonymous',
      reporterPoints: 20,
      verifications: 0,
      status: 'Reported',
      createdAt: new Date().toISOString().split('T')[0],
      image,
    }
    addIssue(newIssue)
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="page" style={{ textAlign: 'center', paddingTop: '60px' }}>
      <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
      <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#10b981', marginBottom: '8px' }}>Issue Reported!</h2>
      <p style={{ color: '#94a3b8', marginBottom: '8px' }}>You earned <strong style={{ color: '#f59e0b' }}>+20 points</strong></p>
      <p style={{ color: '#94a3b8', marginBottom: '28px' }}>Your report is now live and being tracked on FixChain.</p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={() => setPage('tracker')}>View on FixChain</button>
        <button className="btn" onClick={() => { setSubmitted(false); setImage(null); setAiResult(null); setDuplicate(null); setLocation(''); setName('') }}
          style={{ background: '#1e293b', color: '#e2e8f0', border: '1px solid #334155' }}>
          Report Another
        </button>
      </div>
    </div>
  )

  return (
    <div className="page">
      <h1 className="page-title">📸 Report an Issue</h1>
      <p className="page-sub">Upload a photo — Gemini AI will automatically detect and categorize the civic issue.</p>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Left: Upload */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="card">
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '12px' }}>📷 Upload Photo *</label>
            <div onClick={() => fileRef.current.click()}
              style={{
                border: '2px dashed #334155', borderRadius: '10px', padding: '32px',
                textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s',
                background: image ? 'transparent' : '#0f172a',
              }}>
              {image
                ? <img src={image} alt="preview" style={{ maxWidth: '100%', borderRadius: '8px', maxHeight: '220px', objectFit: 'cover' }} />
                : <div style={{ color: '#94a3b8' }}>
                    <div style={{ fontSize: '36px', marginBottom: '8px' }}>📁</div>
                    <div>Click to upload image</div>
                    <div style={{ fontSize: '12px', marginTop: '4px' }}>JPG, PNG, WEBP</div>
                  </div>
              }
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </div>

          <div className="card">
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '8px' }}>📍 Location *</label>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. MG Road, Near Bus Stand" />
          </div>

          <div className="card">
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '8px' }}>👤 Your Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Optional" />
          </div>

          {error && <div style={{ color: '#ef4444', background: '#7f1d1d22', border: '1px solid #7f1d1d', borderRadius: '8px', padding: '10px 14px', fontSize: '14px' }}>{error}</div>}

          <button className="btn btn-primary" onClick={handleAnalyze} disabled={loading || !imageBase64}
            style={{ fontSize: '16px', padding: '14px' }}>
            {loading ? '🤖 Analyzing with Gemini AI...' : '🤖 Analyze with Gemini AI'}
          </button>
        </div>

        {/* Right: AI Result */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!aiResult && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#94a3b8' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>🤖</div>
              <div>Upload an image and click Analyze</div>
              <div style={{ fontSize: '13px', marginTop: '8px' }}>Gemini AI will auto-detect everything</div>
            </div>
          )}

          {loading && (
            <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#94a3b8' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px', animation: 'spin 1s linear infinite' }}>⚙️</div>
              <div style={{ color: '#6366f1', fontWeight: 600 }}>Gemini AI is analyzing...</div>
              <div style={{ fontSize: '13px', marginTop: '8px' }}>Detecting issue type, severity, department...</div>
            </div>
          )}

          {aiResult && (
            <>
              {duplicate?.isDuplicate && (
                <div style={{ background: '#78350f33', border: '1px solid #f59e0b', borderRadius: '10px', padding: '14px', fontSize: '14px' }}>
                  ⚠️ <strong>Possible duplicate detected</strong> — A similar issue already exists nearby (confidence: {Math.round(duplicate.confidence * 100)}%). You can still submit to add your verification.
                </div>
              )}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontWeight: 700 }}>🤖 AI Analysis Result</h3>
                  <span style={{ background: '#6366f133', color: '#818cf8', padding: '4px 10px', borderRadius: '20px', fontSize: '12px' }}>Gemini 1.5 Flash</span>
                </div>
                {[
                  { label: 'Category', value: aiResult.category },
                  { label: 'Severity', value: aiResult.severity, badge: true },
                  { label: 'Department', value: aiResult.department },
                  { label: 'Priority Score', value: `${aiResult.priority_score}/100` },
                  { label: 'Safety Risk', value: aiResult.safety_risk ? '⚠️ Yes' : '✅ No' },
                  { label: 'People Affected', value: aiResult.estimated_affected },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #334155', fontSize: '14px' }}>
                    <span style={{ color: '#94a3b8' }}>{row.label}</span>
                    {row.badge
                      ? <span className={`badge badge-${row.value.toLowerCase()}`}>{row.value}</span>
                      : <span style={{ fontWeight: 600 }}>{row.value}</span>
                    }
                  </div>
                ))}
                <div style={{ marginTop: '12px', color: '#94a3b8', fontSize: '13px', lineHeight: 1.6 }}>
                  <strong style={{ color: '#e2e8f0' }}>Description:</strong><br />{aiResult.description}
                </div>
              </div>

              <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '10px', padding: '14px', fontSize: '13px', color: '#94a3b8' }}>
                🏆 Submitting will earn you <strong style={{ color: '#f59e0b' }}>+20 Hero Points</strong>
              </div>

              <button className="btn btn-success" onClick={handleSubmit} style={{ fontSize: '16px', padding: '14px' }}>
                ✅ Submit Report
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}