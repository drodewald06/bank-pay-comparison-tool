import { useState } from 'react'
import Header from './components/Header'
import OverviewDashboard from './components/OverviewDashboard'
import StateComparison from './components/StateComparison'
import AccountComparison from './components/AccountComparison'
import OperatingModelComparison from './components/OperatingModelComparison'

export type Tab = 'overview' | 'states' | 'accounts' | 'models'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  return (
    <div className="min-h-screen bg-slate-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && <OverviewDashboard />}
        {activeTab === 'states' && <StateComparison />}
        {activeTab === 'accounts' && <AccountComparison />}
        {activeTab === 'models' && <OperatingModelComparison />}
      </main>
    </div>
  )
}
