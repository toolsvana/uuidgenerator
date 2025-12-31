'use client';
import { useState } from 'react';

export default function UuidGeneratorTool() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(1);

  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const handleGenerate = () => {
    const newUuids = Array.from({ length: count }, () => generateUUID());
    setUuids(newUuids);
  };

  const copyToClipboard = (uuid: string) => {
    navigator.clipboard.writeText(uuid);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">UUID Generator</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Generate RFC 4122 compliant UUIDs (v4). Create unique identifiers for databases, APIs, and applications.</p>
        </div>

        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-slate-300">Number of UUIDs:</label>
          <input type="number" min="1" max="100" value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-24 rounded-lg border border-white/10 bg-slate-900/40 px-4 py-2 text-white"/>
        </div>

        <button onClick={handleGenerate} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90">
          Generate UUID{count > 1 ? 's' : ''}
        </button>

        {uuids.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium text-slate-300">Generated UUIDs</h3>
              {uuids.length > 1 && (
                <button onClick={copyAll} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy All
                </button>
              )}
            </div>
            <div className="space-y-2">
              {uuids.map((uuid, idx) => (
                <div key={idx} className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900/60 px-4 py-3">
                  <code className="font-mono text-sm text-cyan-400">{uuid}</code>
                  <button onClick={() => copyToClipboard(uuid)} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
