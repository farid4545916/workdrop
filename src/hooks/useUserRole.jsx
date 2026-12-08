import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'
import AuthContext from '../context/AuthContext'
import useAxiosSecure from './useAxiosSecure'

const useUserRole = () => {
  const { user, loading: authLoading } = useContext(AuthContext)
  const axiosSecure = useAxiosSecure()

  const {
    data: role = 'buyer',
    isLoading: roleLoading,
  } = useQuery({
    queryKey: ['userRole', user?.email],
    enabled: !authLoading && !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?email=${user.email}`)
      const data = Array.isArray(res.data) ? res.data[0] : res.data
      return data?.role || 'buyer'
    },
  })

  return { role, roleLoading: authLoading || roleLoading }
}

export default useUserRole 