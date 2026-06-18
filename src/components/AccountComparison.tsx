import { useState, useMemo } from 'react'
import { accounts } from '../data/mockData'
import { Account, OperatingModel } from '../types'

const fmt$ = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(1)}M` : `$${(n / 1_000).toFixed(0)}K`

const MODELS: OperatingModel[] = ['MSO', 'Single-State Chain', 'Independent', 'Medical Only', 'Adult-Use', 'Delivery Only']

type Col = 'name' | 'state' | 'pbbRate' | 'pbbGrowthMoM' | 'monthlyTransactions' | 'avgTicket' | 'pbbVolume'

export default function AccountComparison() {
  const [search, setSearch] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [modelFilter, setModelFilter] = useState<OperatingModel | ''>('')
  const [sortCol, setSortCol] = useState<Col>('pbbRate')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const states = useMemo(() => [...new Set(accounts.map(a => a.stateCode))].sort(), [])

  const filtered = useMemo(() => {
    let list = [...accounts]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(a => a.name.toLowerCase().includes(q) || a.state.toLowerCase().includes(q))
    }
    if (stateFilter) list = list.filter(a => a.stateCode === stateFilter)
    if (modelFilter) list = list.filter(a => a.operatingModel === modelFilter)
    list.sort((a, b) => {
      const av = a[sortCol] as number | string
      const bv = b[sortCol] as number | string
      const cmp = typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number)
      return sortDir === 'asc' ? cmp : -cmp
    })
    return list
  }, [search, stateFilter, modelFilter, sortCol, sortDir])

  function handleSort(col: Col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortCol(col); setSortDir('desc') }
  }

  function SortIcon({ col }: { col: Col }) {
    if (sortCol !== col) return <span className="text-slate-300 ml-1">↕</span>
    return <span className="text-violet-600 ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>
  }

  const modelColor: Record<OperatingModel, string> = {
    'MSO': 'bg-violet-100 text-violet-700',
    'Single-State Chain': 'bg-blue-100 text-blue-700',
    'Independent': 'bg-slate-100 text-slate-600',
    'Medical Only': 'bg-green-100 text-green-700',
    'Adult-Use': 'bg-orange-100 text-orange-700',
    'Delivery Only': 'bg-pink-100 text-pink-700',
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Account Comparison</h1>
          <p className="text-sm text-slate-500 mt-1">
            {filtered.length} of {accounts.length} accounts
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            placeholder="Search accounts…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-400 w-48"
          />
          <select
            value={stateFilter}
            onChange={e => setStateFilter(e.target.value)}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
          >
            <option value="">All States</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={modelFilter}
            onChange={e => setModelFilter(e.target.value as OperatingModel | '')}
            className="border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-violet-400"
          >
            <option value="">All Models</option>
            {MODELS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('name')}>
                  Account <SortIcon col="name" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('state')}>
                  State <SortIcon col="state" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Model
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('pbbRate')}>
                  PbB Rate <SortIcon col="pbbRate" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('pbbGrowthMoM')}>
                  MoM Growth <SortIcon col="pbbGrowthMoM" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('avgTicket')}>
                  Avg Ticket <SortIcon col="avgTicket" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none" onClick={() => handleSort('pbbVolume')}>
                  PbB Volume <SortIcon col="pbbVolume" />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Top Drivers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((a: Account, i: number) => (
                <tr key={a.id} className={`${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'} hover:bg-violet-50/30 transition-colors`}>
                  <td className="px-4 py-3 font-semibold text-slate-900">{a.name}</td>
                  <td className="px-4 py-3 text-slate-600">{a.stateCode}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${modelColor[a.operatingModel]}`}>
                      {a.operatingModel}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-100 rounded-full h-1.5 flex-shrink-0">
                        <div className="bg-violet-500 h-1.5 rounded-full" style={{ width: `${(a.pbbRate / 50) * 100}%` }} />
                      </div>
                      <span className="font-bold text-violet-700">{a.pbbRate.toFixed(1)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-emerald-600 font-semibold">+{a.pbbGrowthMoM.toFixed(1)} pp</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">${a.avgTicket}</td>
                  <td className="px-4 py-3 text-slate-600">{fmt$(a.pbbVolume)}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {a.topFeatures.slice(0, 2).map(f => (
                        <span key={f} className="text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{f}</span>
                      ))}
                      {a.topFeatures.length > 2 && (
                        <span className="text-xs text-slate-400">+{a.topFeatures.length - 2}</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">No accounts match your filters.</div>
        )}
      </div>
    </div>
  )
}
