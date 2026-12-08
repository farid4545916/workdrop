import React, { createContext, useEffect, useState, useContext } from 'react'
import AuthContext from './AuthContext'
import useAxiosSecure from '../hooks/useAxiosSecure'
import { toast } from 'react-toastify'

const DataContext = createContext(null)

const DataProvider = ({ children }) => {
  const { user, loading: authLoading } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()

  const [coins, setCoins] = useState(0)
  const [tasks, setTasks] = useState([])
  const [payments, setPayments] = useState([])
  const [withdrawals, setWithdrawals] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [notifications, setNotifications] = useState([])


  useEffect(() => {

    if (authLoading || !user?.email) return

    const load = async () => {
      try {
        const [userRes, tasksRes, payRes, buyerSubsRes, workerSubsRes, workerWithRes, notifRes] = await Promise.allSettled([
          axiosSecure.get(`/users?email=${user.email}`),
          axiosSecure.get('/tasks'),
          axiosSecure.get(`/payments/${user.email}`),
          axiosSecure.get(`/submissions/buyer/${user.email}`),
          axiosSecure.get(`/submissions/worker/${user.email}`),
          axiosSecure.get(`/withdrawals/worker/${user.email}`),
          axiosSecure.get(`/notifications/${user.email}`),
        ])

        if (userRes.status === 'fulfilled') {
          const me = Array.isArray(userRes.value.data) ? userRes.value.data[0] : userRes.value.data
          setCoins(me?.coins || 0)
          if (me?.role) {
            localStorage.setItem('current_role', me.role)
          }
          localStorage.setItem('coins', (me?.coins || 0).toString())
        }

        if (tasksRes.status === 'fulfilled') {
          setTasks(tasksRes.value.data.filter(t => t.buyer_email === user.email))
        }

        if (payRes.status === 'fulfilled') {
          setPayments(payRes.value.data)
        }

        if (buyerSubsRes.status === 'fulfilled' || workerSubsRes.status === 'fulfilled') {
          const buyerSubs = buyerSubsRes.status === 'fulfilled' ? buyerSubsRes.value.data : []
          const workerSubs = workerSubsRes.status === 'fulfilled' ? workerSubsRes.value.data : []
          setSubmissions([...buyerSubs, ...workerSubs])
        }

        if (workerWithRes.status === 'fulfilled') {
          setWithdrawals(workerWithRes.value.data)
        }

        if (notifRes.status === 'fulfilled') {
          setNotifications(notifRes.value.data)
        }
      } catch (err) { console.error(err) }
    }
    load()
  }, [user?.email, authLoading])

  const addTask = async (task) => {
    try {
      const res = await axiosSecure.post('/tasks', task)
      setTasks(prev => [...prev, res.data])
      setCoins(prev => prev - task.cost)
      return true
    } catch {
      toast.error('Failed to add task')
      return false
    }
  }
  const updateTask = async (id, updatedFields) => {
    try {
      await axiosSecure.patch(`/tasks/${id}`, updatedFields)
      setTasks(prev => prev.map(t => t._id === id ? { ...t, ...updatedFields } : t))
    } catch { toast.error('Update failed') }
  }
  const deleteTask = async (t) => {
    try {
      await axiosSecure.delete(`/tasks/${t._id}`)
      setTasks(prev => prev.filter(x => x._id !== t._id))
      setCoins(prev => prev + t.cost)
    } catch { toast.error('Delete failed') }
  }

  const addSubmission = async (data) => {
    try {
      await axiosSecure.post('/submissions', data)
      toast.success('Submission sent')
    } catch { toast.error('Failed') }
  }
  const approveSubmission = async (id) => {
    try {
      await axiosSecure.patch(`/submissions/${id}/status`, { status: 'approved' })
      setSubmissions(prev => prev.map(s => s._id === id ? { ...s, status: 'approved' } : s))
    } catch { toast.error('Failed') }
  }
  const rejectSubmission = async (id) => {
    try {
      await axiosSecure.patch(`/submissions/${id}/status`, { status: 'rejected' })
      setSubmissions(prev => prev.map(s => s._id === id ? { ...s, status: 'rejected' } : s))
    } catch { toast.error('Failed') }
  }

  const purchaseCoins = async (pack) => {
    try {
      const res = await axiosSecure.post('/payments', { coins: pack.coins, amount: pack.amount, email: user.email })
      setPayments(prev => [...prev, res.data])
      setCoins(prev => prev + pack.coins)
      toast.success(`Purchased ${pack.coins} coins`)
    } catch { toast.error('Payment failed') }
  }

  const withdrawCoins = async (req) => {
    try {
      await axiosSecure.post('/withdrawals', req)
      toast.success('Withdrawal requested')
      return true
    } catch {
      toast.error('Failed')
      return false
    }
  }
  const approveWithdrawal = async (id) => {
    try {
      await axiosSecure.patch(`/withdrawals/${id}/approve`)
      setWithdrawals(prev => prev.filter(w => w._id !== id))
      toast.success('Withdrawal approved')
    } catch { toast.error('Failed') }
  }

  return (
    <DataContext.Provider value={{ coins, tasks, payments, withdrawals, submissions, notifications, addTask, updateTask, deleteTask, addSubmission, approveSubmission, rejectSubmission, purchaseCoins, withdrawCoins, approveWithdrawal }}>
      {children}
    </DataContext.Provider>
  )
}

export default DataContext
export { DataProvider }