import React, { useContext, useState } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const Withdrawals = () => {
  const { coins, withdrawals, withdrawCoins } = useContext(DataContext)
  const [coinInput, setCoinInput] = useState('')
  const [system, setSystem] = useState('Bkash')
  const [account, setAccount] = useState('')
  const usd = (parseInt(coinInput) || 0) / 20
  const canWithdraw = coins >= 200

  const handleSubmit = e => {
    e.preventDefault()
    const c = parseInt(coinInput)
    if (!c || c > coins) return
    withdrawCoins({ coins: c, amountUsd: c/20, payment_system: system, account_number: account })
    setCoinInput('')
    setAccount('')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Withdrawals</h1>
      <p>Current Coins: <strong>{coins}</strong> (equivalent ${(coins/20).toFixed(2)}$)</p>

      {!canWithdraw && <p className="text-error">You need at least 200 coins to withdraw.</p>}

      {canWithdraw && (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          <input type="number" value={coinInput} onChange={e=>setCoinInput(e.target.value)} placeholder="Coins to withdraw" className="input input-bordered w-full" />
          <input type="text" value={usd.toFixed(2)} readOnly className="input input-bordered w-full" />
          <select className="select select-bordered w-full" value={system} onChange={e=>setSystem(e.target.value)}>
            <option>Bkash</option>
            <option>Rocket</option>
            <option>Nagad</option>
            <option>Paypal</option>
          </select>
          <input type="text" value={account} onChange={e=>setAccount(e.target.value)} placeholder="Account Number" className="input input-bordered w-full" />
          {coinInput && parseInt(coinInput) <= coins && parseInt(coinInput) >= 200 ? (
            <button className="btn btn-primary w-full">Withdraw ${usd.toFixed(2)}</button>
          ) : (
            <p className="text-error">Enter at least 200 coins and not exceed your balance.</p>
          )}
        </form>
      )}

      <h2 className="text-xl font-bold mt-8">Withdrawal Requests</h2>
      {withdrawals.length === 0 ? <p>No withdrawal requests.</p> : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>Date</th><th>Coins</th><th>Amount ($)</th><th>System</th><th>Status</th></tr></thead>
            <tbody>
              {withdrawals.map(w => (
                <tr key={w.id}><td>{new Date(w.date).toLocaleString()}</td><td>{w.coins}</td><td>${w.amountUsd.toFixed(2)}</td><td>{w.payment_system}</td><td>{w.status}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
export default Withdrawals 