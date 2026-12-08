import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const PaymentHistory = () => {
  const { payments } = useContext(DataContext)
  
  const coinPurchases = payments.filter(p => p.type === 'purchase' || !p.type)
  const workerPayments = payments.filter(p => p.type === 'worker_payment')
  
  return (
    <div>
      <h1 className="text-2xl text-center font-bold mb-6">Payment History</h1>
      
      {payments.length === 0 ? (
        <p className="text-gray-500">No payments yet.</p>
      ) : (
        <div className="space-y-8">
          
          {/* Worker Payments Section */}
          {workerPayments.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-blue-600">Payments to Workers</h2>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white shadow rounded-lg">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="text-left">Date</th>
                      <th className="text-left">Worker</th>
                      <th className="text-left">Task ID</th>
                      <th className="text-left">Coins Paid</th>
                      <th className="text-left">Amount ($)</th>
                      <th className="text-left">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {workerPayments.map(p => {
                      const amount = (p.coins / 20).toFixed(2)
                      return (
                        <tr key={p._id || `${p.date}-${p.worker_email}`} className="border-b hover:bg-gray-50">
                          <td>{new Date(p.date).toLocaleString()}</td>
                          <td className="text-sm">
                            <div className="font-medium">{p.worker_email}</div>
                          </td>
                          <td className="text-sm text-gray-600">
                            {p.taskId ? p.taskId.slice(-6) : 'N/A'}
                          </td>
                          <td className="font-medium text-blue-600">{p.coins}</td>
                          <td className="font-medium text-green-600">${amount}</td>
                          <td>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                              Worker Payment
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {coinPurchases.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-green-600">Coin Purchases</h2>
              <div className="overflow-x-auto">
                <table className="table w-full bg-white shadow rounded-lg">
                  <thead className="bg-green-50">
                    <tr>
                      <th className="text-left">Date</th>
                      <th className="text-left">Coins Purchased</th>
                      <th className="text-left">Amount ($)</th>
                      <th className="text-left">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coinPurchases.map(p => {
                      const amt = p.amount ?? (p.coins ? (p.coins / 20).toFixed(2) : '')
                      return (
                        <tr key={p._id || p.date} className="border-b hover:bg-gray-50">
                          <td>{new Date(p.date).toLocaleString()}</td>
                          <td className="font-medium text-green-600">{p.coins}</td>
                          <td className="font-medium text-green-600">${amt}</td>
                          <td>
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                              Coin Purchase
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{workerPayments.length}</div>
                <div className="text-sm text-gray-600">Worker Payments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{coinPurchases.length}</div>
                <div className="text-sm text-gray-600">Coin Purchases</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {workerPayments.reduce((sum, p) => sum + p.coins, 0)}
                </div>
                <div className="text-sm text-gray-600">Total Coins Paid to Workers</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PaymentHistory 