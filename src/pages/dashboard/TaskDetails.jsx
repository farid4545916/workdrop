import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router'
import AuthContext from '../../context/AuthContext'
import useAxiosSecure from '../../hooks/useAxiosSecure'
import { toast } from 'react-toastify'

const TaskDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()
  const [task, setTask] = useState(null)
  const [details, setDetails] = useState('')

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axiosSecure.get(`/tasks/${id}`)
        setTask(res.data)
      } catch (err) { console.error(err) }
    }
    fetchTask()
  }, [id])

  if (!task) return <p>Loading...</p>

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!details.trim()) return
    try {
      await axiosSecure.post('/submissions', {
        taskId: task._id,
        task_title: task.task_title,
        payable_amount: task.payable_amount,
        worker_email: user?.email,
        worker_name: user?.displayName,
        buyer_name: task.buyer_name || 'Unknown',
        buyer_email: task.buyer_email || '',
        submission_details: details,
        current_date: new Date().toISOString()
      })
      toast.success('Submission sent')
      navigate('/dashboard/my-submissions')
    } catch(err){
      toast.error('Failed to submit')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{task.task_title}</h1>
      <img src={task.task_image_url} alt="task" className="w-full max-h-64 object-cover rounded" />
      <p>{task.task_detail}</p>
      <ul className="list-disc ml-6 text-sm space-y-1">
        <li>Payable: {task.payable_amount} coins</li>
        <li>Deadline: {task.completion_date}</li>
        <li>Workers Needed: {task.required_workers}</li>
        <li>Submission Info: {task.submission_info}</li>
      </ul>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea className="textarea textarea-bordered w-full" placeholder="Submission Details" value={details} onChange={e=>setDetails(e.target.value)}></textarea>
        <button className="btn btn-primary" disabled={!details.trim()}>Submit</button>
      </form>
    </div>
  )
}
export default TaskDetails 