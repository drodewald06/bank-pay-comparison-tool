import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { computeModelStats, accounts } from '../data/mockData'
import { OperatingModel } from '../types'

const fmt$ = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${(n / 1_000).toFixed(0)}K`

const MODEL_COLOR: Record<OperatingModel, string> = {
  'MSO': '#7c3aed',
  'Single-State Chain': '#2563eb',
  'Independent': '#64748b',
  'Medical Only': '#16a34a',
  'Adult-Use': '#ea580c',
  'Delivery Only': '#db2777',
}

const INSIGHTS: Record<OperatingModel, string> = {
  'MSO': 'Multi-state operators lead adoption — centralized training programs and loyalty integrations drive scale.',
  'Single-State Chain': 'Strong adoption with consistent checkout signage and regional staff training programs.',
  'Adult-Use': 'High adoption in recreational markets; budtender education is the #1 driver.',
  'Delivery Only': 'Highest per-account rate — delivery context makes PbB the natural default payment choice.',
  'Independent': 'Opportunity segment — single-tactic adopters; adding loyalty integration could +12pp.',
  'Medical Only': 'Patient trust established; adding QR code and receipt prompts is low-friction next step.',
}

export default function OperatingModelComparison() {
  const modelStats = computeModelStats()

  const featureCounts = (model: OperatingModel) => {
    const accts = accounts.filter(a => a.operatingModel === model)
    const all = accts.flatMap(a => a.topFeatures)
    const counts = new Map<string, number>()
    for (const f of all) counts.set(f, (counts.get(f) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Operating Model Comparison</h1>
        <p className="text-sm text-slate-500 mt-1">PbB adoption benchmarks by business type — use for comparable operator analysis</p>
      </div>

      {/* Summary bar charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 mb-4">Average PbB Rate by Model</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={modelStats} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 90 }}>
              <XAxis type="number" tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="model" tick={{ fontSize: 11 }} width={88} />
              <Tooltip formatter={(v: number) => [`${v.toFixed(1)}%`, 'Avg PbB Rate']} />
              <Bar dataKey="avgPbbRate" radius={[0, 4, 4, 0]}>
                {modelStats.map(m => (
                  <Cell key={m.model} fill={MODEL_COLOR[m.model]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 mb-4">Monthly PbB Volume by Model</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={modelStats} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 90 }}>
              <XAxis type="number" tickFormatter={v => fmt$(v)} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="model" tick={{ fontSize: 11 }} width={88} />
              <Tooltip formatter={(v: number) => [fmt$(v), 'PbB Volume']} />
              <Bar dataKey="totalPbbVolume" radius={[0, 4, 4, 0]} fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Model detail cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modelStats.map(m => {
          const features = featureCounts(m.model)
          return (
            <div key={m.model} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: MODEL_COLOR[m.model] }} />
                  <span className="text-sm font-bold text-slate-900">{m.model}</span>
                </div>
                <span className="text-lg font-extrabold" style={{ color: MODEL_COLOR[m.model] }}>{m.avgPbbRate.toFixed(1)}%</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center mb-3 pb-3 border-b border-slate-100">
                <div>
                  <div className="text-sm font-bold text-slate-900">{m.accountCount}</div>
                  <div className="text-xs text-slate-400">Accounts</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">${m.avgTicket.toFixed(0)}</div>
                  <div className="text-xs text-slate-400">Avg Ticket</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-emerald-600">+{m.avgGrowthMoM.toFixed(1)} pp</div>
                  <div className="text-xs text-slate-400">MoM Growth</div>
                </div>
              </div>
              <div className="mb-3">
                <div className="text-xs font-semibold text-slate-500 mb-1.5">Top Enablement Tactics</div>
                <div className="flex flex-wrap gap-1">
                  {features.map(([f, count]) => (
                    <span key={f} className="text-xs px-2 py-0.5 rounded-full border border-slate-200 text-slate-600">
                      {f} <span className="text-slate-400">({count})</span>
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{INSIGHTS[m.model]}</p>
            </div>
          )
        })}
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-900">Model Benchmark Summary</h2>
          <p className="text-xs text-slate-500 mt-0.5">Use to identify comparable operators when building sales cases</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Operating Model', 'Accounts', 'Avg PbB Rate', 'Avg Ticket', 'MoM Growth', 'Total PbB Vol'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {modelStats.map((m, i) => (
                <tr key={m.model} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: MODEL_COLOR[m.model] }} />
                      <span className="font-semibold text-slate-900">{m.model}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{m.accountCount}</td>
                  <td className="px-4 py-3 font-bold" style={{ color: MODEL_COLOR[m.model] }}>{m.avgPbbRate.toFixed(1)}%</td>
                  <td className="px-4 py-3 text-slate-600">${m.avgTicket.toFixed(0)}</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">+{m.avgGrowthMoM.toFixed(1)} pp</td>
                  <td className="px-4 py-3 text-slate-600">{fmt$(m.totalPbbVolume)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
