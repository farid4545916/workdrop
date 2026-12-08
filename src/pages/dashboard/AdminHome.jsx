import React, { useEffect, useState } from 'react'
import useAxiosSecure from '../../hooks/useAxiosSecure'

const AdminHome = () => {
  const axiosSecure = useAxiosSecure()
  const [stats, setStats] = useState({ workers: 0, buyers: 0, totalCoins: 0, totalPayments: 0 })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosSecure.get('/admin/stats')
        setStats(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchStats()
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Overview</h2>
      <div className="stats shadow w-full">
        <div className="stat">
          <div className="stat-title">Total Workers</div>
          <div className="stat-value">{stats.workers}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Buyers</div>
          <div className="stat-value">{stats.buyers}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Coins</div>
          <div className="stat-value">{stats.totalCoins}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Payments</div>
          <div className="stat-value">{stats.totalPayments}</div>
        </div>
      </div>
    </div>
  )
}

export default AdminHome 