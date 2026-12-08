import React, { useEffect, useState, useContext } from 'react'
import AuthContext from '../../context/AuthContext'
import useAxiosSecure from '../../hooks/useAxiosSecure'

const MySubmissions = () => {
  const { user } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()
  const [my, setMy] = useState([])
  const [page, setPage] = useState(1)
  const PER_PAGE = 5

  useEffect(() => {
    const fetchSubs = async () => {
      if(!user?.email) return
      try {
        const res = await axiosSecure.get(`/submissions/worker/${user.email}`)
        setMy(res.data)
      } catch(err){ console.error(err) }
    }
    fetchSubs()
  }, [user?.email])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Submissions</h1>
      {my.length === 0 ? <p>No submissions yet.</p> : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>Task</th><th>Payable</th><th>Status</th></tr></thead>
            <tbody>
              {my.slice((page-1)*PER_PAGE, page*PER_PAGE).map(s => (
                <tr key={s._id} className={s.status === 'approved' ? 'text-success' : s.status === 'rejected' ? 'text-error' : ''}>
                  <td>{s.task_title}</td>
                  <td>{s.payable_amount}</td>
                  <td>{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex justify-center gap-2">
            <button className="btn btn-xs" disabled={page===1} onClick={()=>setPage(p=>p-1)}>Prev</button>
            {Array.from({length: Math.ceil(my.length/PER_PAGE)}, (_,i)=>(
              <button key={i} className={`btn btn-xs ${page===i+1?'btn-active':''}`} onClick={()=>setPage(i+1)}>{i+1}</button>
            ))}
            <button className="btn btn-xs" disabled={page===Math.ceil(my.length/PER_PAGE)} onClick={()=>setPage(p=>p+1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  )
}
export default MySubmissions 