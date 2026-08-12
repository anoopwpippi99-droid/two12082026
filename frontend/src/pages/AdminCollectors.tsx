import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CollectorInfo, CollectorLog } from '../types';
import { Database, RefreshCw, CheckCircle2, AlertCircle, Play, Shield, Globe, Clock, History } from 'lucide-react';

export const AdminCollectors: React.FC = () => {
  const [collectors, setCollectors] = useState<CollectorInfo[]>([]);
  const [logs, setLogs] = useState<CollectorLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningKey, setRunningKey] = useState<string | null>(null);
  const [runMessage, setRunMessage] = useState<string | null>(null);

  const fetchCollectorData = async () => {
    try {
      const [colRes, logRes] = await Promise.all([
        api.get('/collectors'),
        api.get('/collectors/logs'),
      ]);
      setCollectors(colRes.data.data);
      setLogs(logRes.data.data);
    } catch (err) {
      console.error('Failed to load collector status', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollectorData();
  }, []);

  const handleRunCollector = async (key: string) => {
    setRunningKey(key);
    setRunMessage(null);

    try {
      const res = await api.post(`/collectors/run/${key}`);
      setRunMessage(`✓ Collector '${key}' executed: ${res.data.data?.items_updated || 0} exams synced.`);
      await fetchCollectorData();
    } catch (err: any) {
      setRunMessage(`❌ Execution failed: ${err.message}`);
    } finally {
      setRunningKey(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Database className="w-4 h-4" />
            <span>Modular Ingestion Pipeline</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Data Source Collectors
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage source-based exam collectors for SSC, Railway, UPSC, Banking, and State PSC official portals.
          </p>
        </div>

        <button
          onClick={() => handleRunCollector('all')}
          disabled={runningKey !== null}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${runningKey === 'all' ? 'animate-spin' : ''}`} />
          <span>{runningKey === 'all' ? 'Syncing All Sources...' : 'Sync All Registered Collectors'}</span>
        </button>
      </div>

      {runMessage && (
        <div className="p-4 rounded-2xl bg-brand-50 border border-brand-200 text-brand-800 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0" />
          <span>{runMessage}</span>
        </div>
      )}

      {/* Collectors Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Active Source Collectors</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collectors.map((c) => (
            <div
              key={c.key}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4 hover:border-brand-300 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Database className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {c.last_status || 'READY'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{c.name}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{c.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">Source: <strong className="text-slate-800">{c.source_name}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Last run: <strong className="text-slate-800">{c.last_run ? new Date(c.last_run).toLocaleDateString('en-IN') : 'Never'}</strong></span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleRunCollector(c.key)}
                disabled={runningKey !== null}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 text-xs font-bold text-slate-700 transition-colors disabled:opacity-50"
              >
                <Play className={`w-3.5 h-3.5 ${runningKey === c.key ? 'animate-spin' : ''}`} />
                <span>{runningKey === c.key ? 'Executing Ingestion...' : 'Run Collector Now'}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Audit Logs */}
      <div className="space-y-4 pt-4 border-t border-slate-200">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <History className="w-5 h-5 text-brand-600" />
          <span>Ingestion Audit History</span>
        </h2>

        <div className="rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Collector</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Items Found</th>
                  <th className="py-3 px-4">Items Updated</th>
                  <th className="py-3 px-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logs.slice(0, 10).map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-4 font-bold text-slate-900">{log.collector_name}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.status === 'SUCCESS' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600 font-medium">{log.items_found}</td>
                    <td className="py-3 px-4 text-slate-600 font-medium">{log.items_updated}</td>
                    <td className="py-3 px-4 text-slate-400">
                      {new Date(log.executed_at).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
