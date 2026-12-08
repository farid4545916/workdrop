import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'
import AuthContext from '../../context/AuthContext'

const WorkerHome = () => {
  const { submissions, coins } = useContext(DataContext)
  const { user } = useContext(AuthContext)
  const mySubs = submissions.filter(s => s.worker_email === user?.email)
  const totalSubs = mySubs.length
  const pendingSubs = mySubs.filter(s => s.status === 'pending').length
  const totalEarn = mySubs.filter(s => s.status === 'approved').reduce((acc, s) => acc + (s.payable_amount||0), 0)
  const dollarValue = (coins/20).toFixed(2)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Worker Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat bg-base-100 shadow"><div className="stat-title">Total Submissions</div><div className="stat-value">{totalSubs}</div></div>
        <div className="stat bg-base-100 shadow"><div className="stat-title">Pending Submissions</div><div className="stat-value">{pendingSubs}</div></div>
        <div className="stat bg-base-100 shadow"><div className="stat-title">Total Earnings (coins)</div><div className="stat-value">{totalEarn}</div></div>
        <div className="stat bg-base-100 shadow"><div className="stat-title">Current Balance ($)</div><div className="stat-value">{dollarValue}</div></div>
      </div>
    </div>
  )
}
export default WorkerHome 