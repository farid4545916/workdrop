import React, { useEffect, useState } from 'react'
import useAxiosSecure from '../../hooks/useAxiosSecure'
import { toast } from 'react-toastify'

const WithdrawRequests = () => {
  const axiosSecure = useAxiosSecure()
  const [pending, setPending] = useState([])

  useEffect(() => {
    const fetchWithdrawals = async () => {
      try {
        const res = await axiosSecure.get('/withdrawals')
        setPending(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchWithdrawals()
  }, [])

  const approve = async (id) => {
    try {
      await axiosSecure.patch(`/withdrawals/${id}/approve`)
      setPending(prev => prev.filter(w => w._id !== id))
      toast.success('Withdrawal approved')
    } catch (err) {
      toast.error('Failed')
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Withdraw Requests</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>User UID</th>
              <th>Coins</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((req, idx) => (
              <tr key={req._id}>
                <td>{idx + 1}</td>
                <td>{req.email || 'Unknown'}</td>
                <td>{req.coins}</td>
                <td>{new Date(req.date).toLocaleString()}</td>
                <td className="capitalize">{req.status}</td>
                <td>
                  <button onClick={() => approve(req._id)} className="btn btn-success btn-xs">Payment Success</button>
                </td>
              </tr>
            ))}
            {pending.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No pending withdrawal requests</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default WithdrawRequests 