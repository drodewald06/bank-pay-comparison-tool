import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { computeStateStats } from '../data/mockData'

const fmt$ = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${(n / 1_000).toFixed(0)}K`

export default function StateComparison() {
  const stats = computeStateStats()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-bold text-slate-900">State Comparison</h1>
        <p className="text-sm text-slate-500 mt-1">Pay by Bank adoption across {stats.length} states · sorted by avg adoption rate</p>
      </div>

      {/* State cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {stats.map((s, i) => (
          <div key={s.stateCode} className={`bg-white rounded-xl border p-4 shadow-sm ${i === 0 ? 'border-violet-400 ring-1 ring-violet-100' : 'border-slate-200'}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-slate-900">{s.stateCode}</span>
                  {i === 0 && <span className="text-xs bg-violet-100 text-violet-700 font-bold px-2 py-0.5 rounded-full">#1</span>}
                </div>
                <div className="text-xs text-slate-500">{s.state}</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-extrabold text-violet-600">{s.avgPbbRate.toFixed(1)}%</div>
                <div className="text-xs text-slate-400">avg rate</div>
              </div>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 mb-3">
              <div className="bg-violet-500 h-2 rounded-full" style={{ width: `${(s.avgPbbRate / 45) * 100}%` }} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs font-bold text-slate-900">{s.accountCount}</div>
                <div className="text-xs text-slate-400">Accounts</div>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">{fmt$(s.totalPbbVolume)}</div>
                <div className="text-xs text-slate-400">PbB Vol.</div>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">{s.pbbPenetration.toFixed(1)}%</div>
                <div className="text-xs text-slate-400">Penetration</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bar chart: PbB volume by state */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-1">Monthly PbB Volume by State</h2>
        <p className="text-xs text-slate-500 mb-4">Total dollar volume processed via Pay by Bank per month</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={[...stats].sort((a, b) => b.totalPbbVolume - a.totalPbbVolume)} margin={{ top: 4, right: 8, bottom: 4, left: 8 }}>
            <XAxis dataKey="stateCode" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => fmt$(v)} tick={{ fontSize: 11 }} width={52} />
            <Tooltip formatter={(v: number) => [fmt$(v), 'PbB Volume']} />
            <Bar dataKey="totalPbbVolume" radius={[4, 4, 0, 0]} fill="#8b5cf6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-bold text-slate-900">State-by-State Metrics</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['State', 'Accounts', 'Avg PbB Rate', 'PbB Volume', 'Total Retail', 'Penetration', 'Top Model'].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.map((s, i) => (
                <tr key={s.stateCode} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{s.stateCode} <span className="text-slate-400 font-normal text-xs">{s.state}</span></td>
                  <td className="px-4 py-3 text-slate-600">{s.accountCount}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-violet-700">{s.avgPbbRate.toFixed(1)}%</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{fmt$(s.totalPbbVolume)}</td>
                  <td className="px-4 py-3 text-slate-600">{fmt$(s.totalRetailSales)}</td>
                  <td className="px-4 py-3 text-slate-600">{s.pbbPenetration.toFixed(1)}%</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{s.topOperatingModel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
