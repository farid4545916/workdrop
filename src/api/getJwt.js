import axios from 'axios'

export const getJwt = (email) => {
  return axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/jwt`, { email }, { withCredentials: true })
} 