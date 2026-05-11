import { useMemo, useState } from 'react'
import './App.css'

const sampleReports = [
  {
    name: 'Dance_Analysis_Report_20251002_174007.pdf',
    focus: 'Posture stability',
    score: 86,
  },
  {
    name: 'Dance_Analysis_Report_20250929_215051.pdf',
    focus: 'Mudra accuracy',
    score: 78,
  },
  {
    name: 'Dance_Analysis_Report_20250929_125029.pdf',
    focus: 'Torso alignment',
    score: 82,
  },
]

const metrics = [
  { label: 'Pose score', value: '0.86', status: 'Stable' },
  { label: 'Mudra score', value: '0.78', status: 'Needs review' },
  { label: 'Torso tilt', value: '8.4 deg', status: 'Within range' },
  { label: 'Frames read', value: '1,248', status: 'Complete' },
]

function App() {
  const [selectedVideo, setSelectedVideo] = useState('9QJjM8y89B8xes1.MP4')
  const [mode, setMode] = useState('full')

  const command = useMemo(() => {
    const flag = mode === 'preview' ? ' --max-frames 300' : ''
    return `python integrated_dance_analyzer.py "Videos/${selectedVideo}"${flag}`
  }, [mode, selectedVideo])

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">SIH Dance Intelligence</p>
            <h1>Bharatanatyam technique analysis</h1>
          </div>
          <button className="primary-button">Export report</button>
        </header>

        <section className="analysis-layout">
          <div className="video-panel">
            <div className="video-preview">
              <div className="pose-line spine" />
              <div className="pose-line arm-left" />
              <div className="pose-line arm-right" />
              <div className="pose-line leg-left" />
              <div className="pose-line leg-right" />
              <div className="scanline" />
              <span>Live pose overlay</span>
            </div>

            <div className="controls">
              <label>
                Video source
                <select value={selectedVideo} onChange={(event) => setSelectedVideo(event.target.value)}>
                  <option>9QJjM8y89B8xes1.MP4</option>
                  <option>86A10802-5E20-4AA7-B99C-35A93E16B9CF.MP4</option>
                  <option>A2E613A3-67A2-4CDC-8C4F-CF90D642760A.MP4</option>
                </select>
              </label>

              <div className="segmented" aria-label="Analysis mode">
                <button className={mode === 'full' ? 'active' : ''} onClick={() => setMode('full')}>
                  Full
                </button>
                <button className={mode === 'preview' ? 'active' : ''} onClick={() => setMode('preview')}>
                  Preview
                </button>
              </div>
            </div>

            <div className="command-box">
              <span>Run command</span>
              <code>{command}</code>
            </div>
          </div>

          <aside className="insights-panel">
            <h2>Analysis snapshot</h2>
            <div className="metric-grid">
              {metrics.map((metric) => (
                <div className="metric-card" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <small>{metric.status}</small>
                </div>
              ))}
            </div>

            <div className="feedback">
              <h3>Priority feedback</h3>
              <p>Keep the torso axis under 10 degrees during transitions and tighten right-hand finger extension for Pataka.</p>
            </div>
          </aside>
        </section>

        <section className="reports">
          <div className="section-heading">
            <h2>Recent reports</h2>
            <button className="ghost-button">Open folder</button>
          </div>
          <div className="report-list">
            {sampleReports.map((report) => (
              <article className="report-card" key={report.name}>
                <div>
                  <h3>{report.focus}</h3>
                  <p>{report.name}</p>
                </div>
                <strong>{report.score}%</strong>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
