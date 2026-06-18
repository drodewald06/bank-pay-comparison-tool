import { Tab } from '../App'

interface Props {
  activeTab: Tab
  setActiveTab: (t: Tab) => void
}

const tabs: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'states', label: 'By State' },
  { id: 'accounts', label: 'By Account' },
  { id: 'models', label: 'By Operating Model' },
]

export default function Header({ activeTab, setActiveTab }: Props) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 leading-none">Pay by Bank</div>
              <div className="text-xs text-slate-500 mt-0.5">Comparison Tool</div>
            </div>
          </div>

          <nav className="flex gap-1">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  activeTab === t.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className="text-xs text-slate-400 flex-shrink-0">
            Internal · Payments Team
          </div>
        </div>
      </div>
    </header>
  )
}
