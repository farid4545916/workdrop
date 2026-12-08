import React, { useEffect, useState, useContext } from 'react'
import useAxiosSecure from '../../hooks/useAxiosSecure'
import AuthContext from '../../context/AuthContext'
import { toast } from 'react-toastify'

const MyTasks = () => {
    const axiosSecure = useAxiosSecure()
    const { user } = useContext(AuthContext)
    const [tasks, setTasks] = useState([])
    const [editTask, setEditTask] = useState(null)
    const [editForm, setEditForm] = useState({ task_title: '', task_detail: '', submission_info: '' })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await axiosSecure.get('/tasks')
                setTasks(res.data.filter(t => t.buyer_email === user?.email))
            } catch (err) { console.error(err) }
        }
        fetchTasks()
    }, [user?.email])

    const handleDelete = async (id) => {
        setLoading(true)
        try {
            await axiosSecure.delete(`/tasks/${id}`)
            setTasks(prev => prev.filter(t => t._id !== id))
            toast.success('Task deleted & coins refunded')
        } catch (err) {
            toast.error('Failed to delete')
        } finally {
            setLoading(false)
        }
    }

    const openEdit = (task) => {
        setEditTask(task)
        setEditForm({
            task_title: task.task_title,
            task_detail: task.task_detail,
            submission_info: task.submission_info || ''
        })
    }
    const closeEdit = () => {
        setEditTask(null)
    }
    const handleEditChange = e => {
        setEditForm({ ...editForm, [e.target.name]: e.target.value })
    }
    const handleEditSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        try {
            await axiosSecure.patch(`/tasks/${editTask._id}`, editForm)
            setTasks(prev => prev.map(t => t._id === editTask._id ? { ...t, ...editForm } : t))
            toast.success('Task updated')
            closeEdit()
        } catch (err) {
            toast.error('Failed to update')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">My Tasks</h1>
            {tasks.length === 0 ? (
                <p>No tasks added yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Required Workers</th>
                                <th>Payable</th>
                                <th>Deadline</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.sort((a, b) => new Date(b.completion_date || 0) - new Date(a.completion_date || 0)).map(task => (
                                <tr key={task._id}>
                                    <td>{task.task_title}</td>
                                    <td>{task.required_workers}</td>
                                    <td>{task.payable_amount}</td>
                                    <td>{task.completion_date}</td>
                                    <td className="flex gap-2">
                                        <button className="btn btn-xs" disabled={task.required_workers===0} onClick={() => openEdit(task)}>Update</button>
                                        <button onClick={() => handleDelete(task._id)} className="btn btn-xs btn-error text-white" disabled={loading}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {editTask && (
                <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
                    <form onSubmit={handleEditSubmit} className="bg-white p-6 rounded shadow w-full max-w-md space-y-4">
                        <h2 className="text-xl font-bold mb-2">Update Task</h2>
                        <input name="task_title" value={editForm.task_title} onChange={handleEditChange} className="input input-bordered w-full" />
                        <textarea name="task_detail" value={editForm.task_detail} onChange={handleEditChange} className="textarea textarea-bordered w-full"></textarea>
                        <input name="submission_info" value={editForm.submission_info} onChange={handleEditChange} className="input input-bordered w-full" />
                        <div className="flex gap-2 justify-end">
                            <button type="button" className="btn btn-outline" onClick={closeEdit}>Cancel</button>
                            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    )
}

export default MyTasks 