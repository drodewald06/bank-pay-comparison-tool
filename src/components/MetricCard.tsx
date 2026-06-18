interface Props {
  label: string
  value: string
  sub?: string
  delta?: string
  deltaUp?: boolean
  accent?: boolean
}

export default function MetricCard({ label, value, sub, delta, deltaUp, accent }: Props) {
  return (
    <div className={`bg-white rounded-xl border p-4 shadow-sm ${accent ? 'border-violet-400 ring-1 ring-violet-100' : 'border-slate-200'}`}>
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{label}</div>
      <div className={`text-2xl font-extrabold leading-tight ${accent ? 'text-violet-600' : 'text-slate-900'}`}>{value}</div>
      {delta && (
        <div className={`text-sm font-semibold mt-1 ${deltaUp ? 'text-emerald-600' : 'text-red-500'}`}>
          {deltaUp ? '▲' : '▼'} {delta}
        </div>
      )}
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </div>
  )
}
