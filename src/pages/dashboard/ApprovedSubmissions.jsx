import React, { useContext } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const ApprovedSubmissions = () => {
  const { submissions } = useContext(DataContext)
  const approved = submissions.filter(s => s.status === 'approved')

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Approved Submissions</h1>
      {approved.length === 0 ? <p>No approved submissions.</p> : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>Task</th><th>Payable</th><th>Buyer</th><th>Status</th></tr></thead>
            <tbody>
              {approved.map(a => (
                <tr key={a._id} className="text-success">
                  <td>{a.task_title}</td>
                  <td>{a.payable_amount}</td>
                  <td>{a.buyer_name}</td>
                  <td>{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ApprovedSubmissions 