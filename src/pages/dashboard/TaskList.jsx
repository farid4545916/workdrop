import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import useAxiosSecure from '../../hooks/useAxiosSecure'

const TaskList = () => {
  const axiosSecure = useAxiosSecure()
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axiosSecure.get('/tasks')
        setTasks(res.data)
      } catch (err) { console.error(err) }
    }
    fetchTasks()
  }, [])

  const available = tasks.filter(t => (t.required_workers || 0) > 0)
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Available Tasks</h1>
      {available.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {available.map(t => (
            <div key={t._id} className="card bg-base-100 shadow p-4">
              <h2 className="card-title mb-2">{t.task_title}</h2>
              <p className="text-sm mb-1">Buyer: {t.buyer_name || 'Unknown'}</p>
              <p className="text-sm mb-1">Deadline: {t.completion_date}</p>
              <p className="text-sm mb-1">Pay: {t.payable_amount} coins</p>
              <p className="text-sm mb-3">Workers Needed: {t.required_workers}</p>
              <Link to={`/dashboard/task/${t._id}`} className="btn btn-primary btn-sm">View Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
export default TaskList 