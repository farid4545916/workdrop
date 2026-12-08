import React, { useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router'
import AuthContext from '../context/AuthContext.js'
import { toast } from 'react-toastify'
import BgImage from '../assets/bg-login.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons'
import { faGoogle } from '@fortawesome/free-brands-svg-icons'

const Signin = () => {
  const { signIn, signInWithGoogle, loading } = useContext(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleSignin = async (e) => {
    e.preventDefault()
    const form = e.target
    const email = form.email.value
    const password = form.password.value

    if (!email || !password) {
      toast.error('Please fill in all fields')
      return
    }

    await signIn(email, password)
    navigate(from, { replace: true })
  }

  const handleGoogleSignin = async () => {
    await signInWithGoogle()
    navigate(from, { replace: true })

  }

  return (
    <div
      className="relative flex min-h-screen items-center justify-start overflow-hidden bg-gray-900 text-white"
      style={{ backgroundImage: `url(${BgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40" />

      <div className="relative z-10 w-full max-w-md px-8 py-10 lg:ml-24">
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Welcome Back</p>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Sign in<span className="text-blue-500">.</span>
        </h2>
        <p className="mt-4 text-sm text-gray-300">
          Don't have an account?{' '}
          <Link to="/auth/register" className="font-semibold text-blue-500 hover:underline">
            Create one
          </Link>
        </p>

        <form className="mt-10 space-y-4" onSubmit={handleSignin}>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="johndoe@hotmail.com"
              required
              className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base pl-10"
            />
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <FontAwesomeIcon icon={faLock} />
            </span>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="********"
              required
              className="input input-bordered w-full bg-gray-800/60 placeholder-gray-400 text-white text-base pl-10"
            />
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={loading}
              className="btn w-full bg-gray-600/60 hover:bg-gray-600 text-white"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="my-6 flex items-center justify-center">
          <span className="h-px flex-1 bg-gray-600" />
          <span className="px-3 text-xs uppercase text-gray-400">or</span>
          <span className="h-px flex-1 bg-gray-600" />
        </div>

        <button
          type="button"
          onClick={handleGoogleSignin}
          className="btn btn-outline w-full flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faGoogle} className="text-red-500" /> Sign in with Google
        </button>
      </div>
    </div>
  )
}

export default Signin 