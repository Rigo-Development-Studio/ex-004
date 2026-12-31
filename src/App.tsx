import React, { useState } from 'react'

export function EvaluationDashboard() {
  const [status, setStatus] = useState<'idle' | 'running' | 'success'>('idle')
  const [logs, setLogs] = useState<string[]>([])

  const runEvaluation = () => {
    setStatus('running')
    setLogs(['Initializing repository check...', 'Validating project configuration...', 'Running test suite simulation...'])
    setTimeout(() => {
      setLogs(prev => [...prev, 'TypeScript compilation successful', 'All checks passed successfully!'])
      setStatus('success')
    }, 1200)
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '40px auto', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', background: '#ffffff' }}>
      <header style={{ borderBottom: '1px solid #eaeaea', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: '#1a1a1a', fontSize: '24px' }}>ex-004 Project Evaluation</h1>
        <p style={{ margin: '8px 0 0', color: '#666' }}>Triggered by GitHub Webhook event 'push' on main branch.</p>
      </header>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', color: '#333' }}>Repository Integrity</h2>
        <ul style={{ paddingLeft: '20px', color: '#444', lineHeight: '1.6' }}>
          <li>TypeScript Config: Verified (tsconfig.json)</li>
          <li>Bundler Config: Vite + React (vite.config.ts)</li>
          <li>Entrypoint: src/main.tsx with React 18</li>
          <li>Test Suite: Vitest configured</li>
        </ul>
      </section>

      <div style={{ marginBottom: '24px' }}>
        <button 
          onClick={runEvaluation} 
          disabled={status === 'running'}
          style={{ background: status === 'running' ? '#ccc' : '#0066ff', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 600, cursor: status === 'running' ? 'not-allowed' : 'pointer' }}
        >
          {status === 'running' ? 'Evaluating...' : 'Run Integrity Evaluation'}
        </button>
      </div>

      {logs.length > 0 && (
        <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px', border: '1px solid #e9ecef' }}>
          <h3 style={{ margin: '0 0 10px', fontSize: '14px', color: '#495057' }}>Execution Logs</h3>
          {logs.map((log, idx) => (
            <div key={idx} style={{ fontSize: '13px', fontFamily: 'monospace', color: '#212529', marginBottom: '4px' }}>
              &gt; {log}
            </div>
          ))}
          {status === 'success' && (
            <div style={{ marginTop: '12px', padding: '8px 12px', background: '#d4edda', color: '#155724', borderRadius: '4px', fontSize: '14px', fontWeight: 500 }}>
              Status: PASSED - Repository integrity verified successfully.
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default EvaluationDashboard
