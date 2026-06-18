import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import MetricCard from './MetricCard'
import { OVERVIEW_STATS, computeStateStats, getTopPerformers, getTopGrowers } from '../data/mockData'

const fmt$ = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${(n / 1_000).toFixed(0)}K`

const fmtPct = (n: number) => `${n.toFixed(1)}%`


export default function OverviewDashboard() {
  const stateStats = computeStateStats().slice(0, 10)
  const topPerformers = getTopPerformers(5)
  const topGrowers = getTopGrowers(5)

  return (
    <div className="space-y-6">
      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <MetricCard label="Accounts" value={String(OVERVIEW_STATS.totalAccounts)} sub="Active on PbB" />
        <MetricCard label="Avg PbB Rate" value={fmtPct(OVERVIEW_STATS.avgPbbRate)} accent delta={`+${OVERVIEW_STATS.avgGrowthMoM.toFixed(1)} pp MoM`} deltaUp />
        <MetricCard label="States" value={String(OVERVIEW_STATS.statesRepresented)} sub="Represented" />
        <MetricCard label="PbB Volume" value={fmt$(OVERVIEW_STATS.totalPbbVolume)} sub="Monthly" />
        <MetricCard label="Total Retail" value={fmt$(OVERVIEW_STATS.totalRetailSales)} sub="Monthly across accounts" />
        <MetricCard label="Avg Growth" value={`+${OVERVIEW_STATS.avgGrowthMoM.toFixed(1)} pp`} sub="MoM adoption" delta="vs. prior period" deltaUp />
      </div>

      {/* State bar chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-900">PbB Adoption Rate by State</h2>
            <p className="text-xs text-slate-500 mt-0.5">Average across all accounts per state · Top 10</p>
          </div>
          <span className="text-xs bg-violet-100 text-violet-700 font-semibold px-2 py-1 rounded">% of transactions</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={stateStats} margin={{ top: 4, right: 8, bottom: 4, left: 0 }}>
            <XAxis dataKey="stateCode" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => `${v}%`} tick={{ fontSize: 11 }} width={36} />
            <Tooltip formatter={(v: number) => [`${v.toFixed(1)}%`, 'Avg PbB Rate']} />
            <Bar dataKey="avgPbbRate" radius={[4, 4, 0, 0]}>
              {stateStats.map((_, i) => (
                <Cell key={i} fill={i === 0 ? '#7c3aed' : i < 3 ? '#8b5cf6' : '#c4b5fd'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top performers */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 mb-1">Top PbB Performers</h2>
          <p className="text-xs text-slate-500 mb-4">Highest adoption rates — use as best practice benchmarks</p>
          <div className="space-y-3">
            {topPerformers.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${i === 0 ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'}`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 truncate">{a.name}</span>
                    <span className="text-sm font-bold text-violet-600 flex-shrink-0">{fmtPct(a.pbbRate)}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                      <div className="bg-violet-500 h-1.5 rounded-full" style={{ width: `${(a.pbbRate / 50) * 100}%` }} />
                    </div>
                    <span className="text-xs text-slate-400 flex-shrink-0">{a.stateCode} · {a.operatingModel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fastest growers */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 mb-1">Fastest Growing Accounts</h2>
          <p className="text-xs text-slate-500 mb-4">Highest month-over-month PbB adoption growth</p>
          <div className="space-y-3">
            {topGrowers.map((a, i) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${i === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'}`}>{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-slate-900 truncate">{a.name}</span>
                    <span className="text-sm font-bold text-emerald-600 flex-shrink-0">+{a.pbbGrowthMoM.toFixed(1)} pp</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{a.stateCode} · {a.operatingModel} · Current rate: {fmtPct(a.pbbRate)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best practices callout */}
      <div className="bg-violet-50 border border-violet-200 rounded-xl p-5">
        <h2 className="text-sm font-bold text-violet-900 mb-3">Best Practice Drivers (Top Performers)</h2>
        <div className="flex flex-wrap gap-2">
          {['Budtender training', 'Loyalty integration', 'Checkout signage', 'Staff incentives', 'Digital receipt prompt', 'Default payment option'].map(f => (
            <span key={f} className="text-xs bg-white border border-violet-200 text-violet-700 font-semibold px-3 py-1 rounded-full">{f}</span>
          ))}
        </div>
        <p className="text-xs text-violet-600 mt-3">Accounts using 3+ enablement tactics average <strong>35%+</strong> PbB adoption vs. <strong>18%</strong> for accounts using 1 tactic.</p>
      </div>
    </div>
  )
}
