import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import useAxiosSecure from '../../hooks/useAxiosSecure'

const ManageUsers = () => {
  const [users, setUsers] = useState([])

  const axiosSecure = useAxiosSecure()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axiosSecure.get('/users')
        setUsers(res.data || [])
      } catch (err) {
        console.error(err)
      }
    }
    fetchUsers()
  }, [])

  const removeUser = (uid) => {
    const updated = users.filter(u => u._id !== uid)
    setUsers(updated)
    // TODO: call backend to delete user (placeholder)
    axiosSecure.delete(`/users/${uid}`).catch(() => { })
    toast.success('User removed')
  }

  const handleRoleChange = (uid, newRole) => {
    const updated = users.map(u => u._id === uid ? { ...u, role: newRole } : u)
    setUsers(updated)
    axiosSecure.patch(`/users/${uid}/role`, { role: newRole }).catch(() => { })
    toast.success('Role updated')
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Avatar</th>
              <th>Name</th>
              <th>Email</th>
              <th>Coins</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id}>
                <td>{idx + 1}</td>
                <td><img src={u.photoURL} alt="avatar" className="w-8 h-8 rounded-full" /></td>
                <td>{u.displayName}</td>
                <td>{u.email}</td>
                <td>{u.coins}</td>
                <td>
                  <select value={u.role} onChange={(e) => handleRoleChange(u._id, e.target.value)} className="select select-xs">
                    <option value="admin">admin</option>
                    <option value="buyer">buyer</option>
                    <option value="worker">worker</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => removeUser(u._id)} className="btn btn-error btn-xs">Remove</button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageUsers 