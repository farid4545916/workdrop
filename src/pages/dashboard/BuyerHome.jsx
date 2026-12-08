import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const BuyerHome = () => {
  const { tasks, coins, payments } = useContext(DataContext)
  const totalTasks = tasks.length
  const pendingWorkers = tasks.reduce((acc, t) => acc + (t.required_workers || 0), 0)
  const totalPaid = payments.filter(p => p.type === 'worker_payment').reduce((acc, p) => acc + (p.coins || 0), 0)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Buyer Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stat bg-base-100 shadow">
          <div className="stat-title">Total Tasks</div>
          <div className="stat-value">{totalTasks}</div>
        </div>
        <div className="stat bg-base-100 shadow">
          <div className="stat-title">Pending Workers</div>
          <div className="stat-value">{pendingWorkers}</div>
        </div>
        <div className="stat bg-base-100 shadow">
          <div className="stat-title">Total Paid</div>
          <div className="stat-value">{totalPaid}</div>
        </div>
        <div className="stat bg-base-100 shadow">
          <div className="stat-title">Coins</div>
          <div className="stat-value">{coins}</div>
        </div>
      </div>
    </div>
  )
}

export default BuyerHome 