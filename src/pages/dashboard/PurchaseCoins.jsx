import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const packs = [
  { coins: 10, amount: 1 },
  { coins: 150, amount: 10 },
  { coins: 500, amount: 20 },
  { coins: 1000, amount: 35 }
]

const PurchaseCoins = () => {
  const { purchaseCoins } = useContext(DataContext)

  return (
    <div className="text-center space-y-6">
      <h1 className="text-2xl font-bold">Purchase Coins</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {packs.map(p => (
          <div key={p.coins} className="card bg-base-100 shadow p-6">
            <h2 className="text-xl font-bold mb-2">{p.coins} Coins</h2>
            <p className="text-lg mb-4">= ${p.amount}</p>
            <button onClick={() => purchaseCoins(p)} className="btn btn-primary w-full">Buy</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PurchaseCoins 