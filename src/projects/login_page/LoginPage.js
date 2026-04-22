import React, { useState } from 'react'
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      alert(`Login with:\nEmail: ${email}\nRemember Me: ${rememberMe}`)
      setIsLoading(false)
    }, 1000)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    if (name === 'email') setEmail(value)
    if (name === 'password') setPassword(value)
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-purple-700 flex items-center justify-center p-3 md:p-4'>
      <div className='w-full max-w-sm md:max-w-md'>
        {/* Card */}
        <div className='bg-white rounded-lg shadow-2xl p-6 md:p-8'>
          {/* Header */}
          <div className='text-center mb-6 md:mb-8'>
            <h1 className='text-2xl md:text-3xl font-bold text-gray-800 mb-1 md:mb-2'>Welcome Back</h1>
            <p className='text-sm md:text-base text-gray-600'>Sign in to your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className='space-y-3 md:space-y-5'>
            {/* Email Field */}
            <div>
              <label htmlFor='email' className='block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2'>
                Email Address
              </label>
              <div className='relative'>
                <FiMail className='absolute left-3 top-2.5 md:top-3 text-gray-400 text-base md:text-lg' />
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={email}
                  onChange={handleInputChange}
                  placeholder='Enter your email'
                  className={`w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2 md:py-2.5 border-2 rounded-lg text-sm md:text-base focus:outline-none transition ${
                    errors.email
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-gray-300 focus:border-blue-500'
                  }`}
                />
              </div>
              {errors.email && <p className='text-red-500 text-xs mt-1'>{errors.email}</p>}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor='password' className='block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2'>
                Password
              </label>
              <div className='relative'>
                <FiLock className='absolute left-3 top-2.5 md:top-3 text-gray-400 text-base md:text-lg' />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id='password'
                  name='password'
                  value={password}
                  onChange={handleInputChange}
                  placeholder='Enter your password'
                  className={`w-full pl-9 md:pl-10 pr-9 md:pr-10 py-2 md:py-2.5 border-2 rounded-lg text-sm md:text-base focus:outline-none transition ${
                    errors.password
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-gray-300 focus:border-blue-500'
                  }`}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-2.5 md:top-3 text-gray-400 hover:text-gray-600 transition'
                >
                  {showPassword ? <FiEyeOff className='text-base md:text-lg' /> : <FiEye className='text-base md:text-lg' />}
                </button>
              </div>
              {errors.password && <p className='text-red-500 text-xs mt-1'>{errors.password}</p>}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2'>
              <label className='flex items-center space-x-2 cursor-pointer'>
                <input
                  type='checkbox'
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className='w-4 h-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-500'
                />
                <span className='text-xs md:text-sm text-gray-700'>Remember me</span>
              </label>
              <a href='#' className='text-xs md:text-sm text-blue-500 hover:text-blue-700 transition'>
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type='submit'
              disabled={isLoading}
              className={`w-full py-2 md:py-2.5 px-4 rounded-lg font-semibold text-sm md:text-base text-white transition ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 active:scale-95'
              }`}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className='my-4 md:my-6 flex items-center'>
            <div className='flex-1 border-t border-gray-300'></div>
            <span className='px-2 md:px-3 text-gray-500 text-xs md:text-sm'>or</span>
            <div className='flex-1 border-t border-gray-300'></div>
          </div>

          {/* Social Login */}
          <div className='space-y-2'>
            <button className='w-full py-2 md:py-2.5 px-4 border-2 border-gray-300 rounded-lg font-medium text-xs md:text-sm text-gray-700 hover:bg-gray-50 transition'>
              Continue with Google
            </button>
          </div>

          {/* Sign Up Link */}
          <p className='text-center mt-4 md:mt-6 text-xs md:text-sm text-gray-600'>
            Don't have an account?{' '}
            <a href='#' className='text-blue-500 hover:text-blue-700 font-semibold transition'>
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage