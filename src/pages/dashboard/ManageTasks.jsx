import React, { useEffect, useState } from 'react'
import useAxiosSecure from '../../hooks/useAxiosSecure'
import { toast } from 'react-toastify'

const ManageTasks = () => {
  const axiosSecure = useAxiosSecure()
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axiosSecure.get('/tasks')
        setTasks(res.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchTasks()
  }, [])

  const deleteTask = async (id) => {
    try {
      await axiosSecure.delete(`/tasks/${id}`)
      setTasks(prev => prev.filter(t => t._id !== id))
      toast.success('Task deleted')
    } catch (err) {
      toast.error('Failed to delete task')
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Manage Tasks</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Category</th>
              <th>Required Workers</th>
              <th>Payable</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, idx) => (
              <tr key={t._id}>
                <td>{idx + 1}</td>
                <td>{t.task_title}</td>
                <td>{t.category || 'N/A'}</td>
                <td>{t.required_workers}</td>
                <td>{t.payable_amount}</td>
                <td>
                  <button onClick={() => deleteTask(t._id)} className="btn btn-error btn-xs">Delete</button>
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center">No tasks available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageTasks 