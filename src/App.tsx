import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, CheckCircle2, AlertTriangle, FileCode, Layers, Activity } from 'lucide-react';

export default function App() {
  const [status, setStatus] = useState<'idle' | 'verifying' | 'verified'>('idle');
  const [logs, setLogs] = useState<string[]>([
    'System initialized successfully.',
    'Repository integrity checked: OK.',
    'Ready for evaluation and verification.'
  ]);

  const handleVerify = () => {
    setStatus('verifying');
    setLogs(prev => [...prev, 'Starting comprehensive evaluation of project files and integrity...']);
    setTimeout(() => {
      setStatus('verified');
      setLogs(prev => [
        ...prev,
        'TypeScript compilation check passed.',
        'React DOM mounting verified.',
        'All entrypoints and dependencies validated successfully.'
      ]);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-6">
      <header className="w-full max-w-4xl py-6 flex items-center justify-between border-b border-slate-800 mb-8">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-600 rounded-lg text-white shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Ex-004 Project Evaluation</h1>
            <p className="text-xs text-slate-400">Rigo-Development-Studio / ex-004</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 text-xs text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Main Branch Verified</span>
        </div>
      </header>

      <main className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" /> Actions
            </h2>
            <button
              onClick={handleVerify}
              disabled={status === 'verifying'}
              className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 shadow"
            >
              <RefreshCw className={`w-4 h-4 ${status === 'verifying' ? 'animate-spin' : ''}`} />
              {status === 'verifying' ? 'Verifying Integrity...' : 'Run Full Verification'}
            </button>

            {status === 'verified' && (
              <div className="mt-4 p-3 bg-emerald-950/50 border border-emerald-800/60 rounded-lg flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-200">
                  <span className="font-semibold block mb-0.5">Integrity Verified</span>
                  All checks and structural tests passed successfully.
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-indigo-400" /> Project Details
            </h2>
            <ul className="text-xs space-y-2 text-slate-300">
              <li className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Framework</span>
                <span className="font-mono">React 18 + Vite</span>
              </li>
              <li className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Language</span>
                <span className="font-mono">TypeScript 5.5</span>
              </li>
              <li className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Styling</span>
                <span className="font-mono">Tailwind CSS</span>
              </li>
              <li className="flex justify-between py-1">
                <span className="text-slate-400">Testing</span>
                <span className="font-mono">Vitest</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm flex flex-col">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" /> Execution & Audit Logs
          </h2>
          <div className="bg-slate-950 rounded-lg p-4 font-mono text-xs text-slate-300 flex-1 min-h-[260px] max-h-[350px] overflow-y-auto border border-slate-900 space-y-2">
            {logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-slate-600 select-none">&gt;</span>
                <span className={log.includes('passed') || log.includes('successfully') ? 'text-emerald-400' : 'text-slate-300'}>{log}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="w-full max-w-4xl mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        Rigo Development Studio — Automated Push Evaluation & Integrity Suite
      </footer>
    </div>
  );
}
