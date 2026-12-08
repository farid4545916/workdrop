import axios from 'axios'
import { useNavigate } from 'react-router'
import { useContext, useRef, useEffect } from 'react'
import AuthContext from '../context/AuthContext'
import { getJwt } from '../api/getJwt'
import { toast } from 'react-toastify'

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
})

let interceptorAttached = false

const useAxiosSecure = () => {
  const navigate = useNavigate()
  const { user, logOut } = useContext(AuthContext)

  const logoutOnceRef = useRef(false)

  useEffect(() => {
    if (interceptorAttached) return

    const resInterceptor = axiosSecure.interceptors.response.use(
      (res) => res,
      async (error) => {
        const status = error.response?.status

        if (status === 401) {
          const originalConfig = error.config || {}

          if (!originalConfig._retry && user?.email) {
            originalConfig._retry = true
            try {
              await getJwt(user.email)
              return axiosSecure(originalConfig)
            } catch (_) {
              /* fall through to logout */
            }
          }

          if (!logoutOnceRef.current) {
            logoutOnceRef.current = true
            logOut?.()
            toast.success('Logged out successfully', { toastId: 'logout-success' })
            navigate('/auth/login')
          }
        } else if (status === 403) {
          navigate('/forbidden')
        }
        return Promise.reject(error)
      },
    )

    interceptorAttached = true

    return () => {
      axiosSecure.interceptors.response.eject(resInterceptor)
      interceptorAttached = false
    }
  }, [navigate, user?.email, logOut])

  return axiosSecure
}

export default useAxiosSecure 