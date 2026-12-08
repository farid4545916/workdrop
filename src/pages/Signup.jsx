import React, { useRef, useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLock, faImage, faUpload } from '@fortawesome/free-solid-svg-icons'
import BgImage from '../assets/bg-login.png'
import { Link, useNavigate, useLocation } from 'react-router'
import AuthContext from '../context/AuthContext.js'
import { toast } from 'react-toastify'
import { uploadImage } from '../api/uploadImg.js'

const Signup = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const { signUp, loading } = useContext(AuthContext)

  const validatePassword = (password) => {
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return false
    }
    if (!/[A-Z]/.test(password)) {
      toast.error('Password must contain at least one uppercase letter')
      return false
    }
    if (!/[a-z]/.test(password)) {
      toast.error('Password must contain at least one lowercase letter')
      return false
    }
    return true
  }

  const formRef = useRef(null)

  const handleSignup = async (e) => {
    e.preventDefault()
    const form = e.target

    const firstName = form.firstName.value
    const lastName = form.lastName.value

    const file = form.photoFile.files[0]
    let photoURL = ''
    if (file) {
      try {
        photoURL = await uploadImage(file)
      } catch(err){
        toast.error('Image upload failed')
        return
      }
    } else {
      toast.error('Please select a profile image')
      return
    }
    const email = form.email.value
    const password = form.password.value
    const selectedRole = form.role.value

    const displayName = `${firstName} ${lastName}`.trim()

    if (!validatePassword(password)) return

    try {
      await signUp(email, password, displayName, photoURL, selectedRole.toLowerCase())
      navigate(from, { replace: true })
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-start overflow-hidden bg-gray-900 text-white"
      style={{ backgroundImage: `url(${BgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40" />

      <div className="relative z-10 w-full max-w-md px-8 py-10 lg:ml-24">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Start for free</p>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Create new account<span className="text-blue-500">.</span>
        </h2>
        <p className="mt-4 text-sm text-gray-300">
          Already A Member?{' '}
          <Link to="/auth/login" className="font-semibold text-blue-500 hover:underline">
            Log In
          </Link>
        </p>

        <form ref={formRef} className="mt-10 space-y-4" onSubmit={handleSignup}>
          <div className="flex gap-4">
            <div className="w-1/2">
              <label htmlFor="firstName" className="mb-2 block text-xs font-medium text-gray-300">First name</label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="John"
                required
                className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base"
              />
            </div>
            <div className="w-1/2">
              <label htmlFor="lastName" className="mb-2 block text-xs font-medium text-gray-300">Last name</label>
              <input
                id="lastName"
                name="lastName"
                placeholder="Doe"
                required
                className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-xs font-medium text-gray-300">Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="johndoe@hotmail.com"
                required
                className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base"
                style={{paddingLeft:'2.5rem'}}
              />
            </div>
          </div>

          <div>
            <label htmlFor="photoFile" className="mb-2 block text-xs font-medium text-gray-300">Profile Picture</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <FontAwesomeIcon icon={faUpload} />
              </span>
              <input
                id="photoFile"
                name="photoFile"
                type="file"
                accept="image/*"
                required
                className="file-input file-input-bordered w-full bg-gray-800/60 text-white" 
                style={{paddingLeft:'2.5rem'}}
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-xs font-medium text-gray-300">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <FontAwesomeIcon icon={faLock} />
              </span>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="********"
                required
                className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="role" className="mb-2 block text-xs font-medium text-gray-300">Select Role</label>
            <select
              id="role"
              name="role"
              required
              className="select select-bordered w-full bg-gray-800/60 text-white text-base"
            >
              <option value="Worker">Worker</option>
              <option value="Buyer">Buyer</option>
            </select>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={loading}
              className="btn w-full bg-gray-600/60 hover:bg-gray-600 text-white"
            >
              {loading ? 'Creating...' : 'Create account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup
