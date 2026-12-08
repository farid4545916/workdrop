import React, { useContext, useState } from 'react'
import DataContext from '../../context/DataProvider.jsx'

const ReviewSubmissions = () => {
  const { submissions, approveSubmission, rejectSubmission } = useContext(DataContext)
  const pending = submissions.filter(s => s.status === 'pending')
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Task Submissions To Review</h1>
      {pending.length === 0 ? (
        <p>No submissions pending.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Worker</th>
                <th>Task</th>
                <th>Payable</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pending.map(s => (
                <tr key={s._id}>
                  <td>{s.worker_name}</td>
                  <td>{s.task_title}</td>
                  <td>{s.payable_amount}</td>
                  <td className="flex gap-2">
                    <button onClick={()=>setSelected(s)} className="btn btn-xs btn-outline">View</button>
                    <button onClick={()=>approveSubmission(s._id)} className="btn btn-xs btn-success text-white">Approve</button>
                    <button onClick={()=>rejectSubmission(s._id)} className="btn btn-xs btn-error text-white">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-4">Submission Detail</h3>
            <pre className="bg-base-200 p-2 rounded text-sm overflow-auto max-h-60">{JSON.stringify(selected, null, 2)}</pre>
            <div className="modal-action">
              <button onClick={()=>setSelected(null)} className="btn">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ReviewSubmissions 