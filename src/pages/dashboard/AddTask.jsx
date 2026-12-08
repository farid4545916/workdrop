import React, { useState, useContext } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'
import useAxiosSecure from '../../hooks/useAxiosSecure'
import AuthContext from '../../context/AuthContext'
import DataContext from '../../context/DataProvider.jsx'
import { uploadImage } from '../../api/uploadImg.js'

const AddTask = () => {
  const [form, setForm] = useState({
    task_title: '',
    task_detail: '',
    required_workers: '',
    payable_amount: '',
    completion_date: '',
    submission_info: '',
    task_image_url: '',
    task_image_file: null
  })
  const [loading, setLoading] = useState(false)
  const handleChange = e => {
    if(e.target.type === 'file'){
      setForm({ ...form, task_image_file: e.target.files[0] })
    }else{
      setForm({ ...form, [e.target.name]: e.target.value })
    }
  }
  const axiosSecure = useAxiosSecure()
  const { user } = useContext(AuthContext)
  const { coins } = useContext(DataContext)
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    const { required_workers, payable_amount } = form
    const total = (parseInt(required_workers) || 0) * (parseInt(payable_amount) || 0)
    if (total > coins) {
      toast.error('Not enough coins. Purchase Coin')
      navigate('/dashboard/purchase')
      return
    }
    setLoading(true)
    try {
      let imgUrl = form.task_image_url
      if (!imgUrl && form.task_image_file) {
        try { imgUrl = await uploadImage(form.task_image_file) } catch { toast.error('Image upload failed'); setLoading(false); return }
      }

      const res = await axiosSecure.post('/tasks', {
        ...form,
        task_image_url: imgUrl,
        task_image_file: undefined,
        required_workers: parseInt(form.required_workers) || 0,
        payable_amount: parseInt(form.payable_amount) || 0,
        buyer_email: user?.email,
        buyer_name: user?.displayName,
        cost: total
      })
      localStorage.setItem('coins', ((coins || 0) - total).toString())
      toast.success('Task added')
      setForm({ task_title: '', task_detail: '', required_workers: '', payable_amount: '', completion_date: '', submission_info: '', task_image_url: '', task_image_file: null })
      navigate('/dashboard/my-tasks')
    } catch (err) {
      toast.error('Failed to add task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add New Task</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="task_title" value={form.task_title} onChange={handleChange} placeholder="Task Title" className="input input-bordered w-full" />
        <textarea name="task_detail" value={form.task_detail} onChange={handleChange} placeholder="Task Details" className="textarea textarea-bordered w-full"></textarea>
        <input type="number" name="required_workers" value={form.required_workers} onChange={handleChange} placeholder="Required Workers" className="input input-bordered w-full" />
        <input type="number" name="payable_amount" value={form.payable_amount} onChange={handleChange} placeholder="Payable Amount" className="input input-bordered w-full" />
        <input type="date" name="completion_date" value={form.completion_date} onChange={handleChange} className="input input-bordered w-full" />
        <input name="submission_info" value={form.submission_info} onChange={handleChange} placeholder="Submission Info" className="input input-bordered w-full" />
        <input type="file" name="task_image_file" onChange={handleChange} className="file-input file-input-bordered w-full" />
        <button className="btn btn-primary w-full" disabled={loading}>{loading ? 'Adding...' : 'Add Task'}</button>
      </form>
    </div>
  )
}

export default AddTask 