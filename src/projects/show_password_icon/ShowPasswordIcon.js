import React, { useState } from 'react'

const ShowPasswordIcon = () => {

    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className='h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-600'>

            <div className='bg-white p-8 rounded-2xl shadow-2xl w-[400px]'>

                <h1 className='text-2xl font-bold text-center mb-6 text-gray-800'>
                    🔐 Show Password
                </h1>

                <div className='relative'>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder='Enter your password'
                        className='w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500'
                    />

                    {/* Eye Icon */}
                    <i
                        className={`fa-regular ${showPassword ? 'fa-eye' : 'fa-eye-slash'} 
                        absolute top-1/2 right-4 transform -translate-y-1/2 text-xl cursor-pointer text-gray-600 hover:text-indigo-600`}
                        onClick={() => setShowPassword(!showPassword)}
                    ></i>
                </div>

                <button className='w-full mt-6 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition'>
                    Login
                </button>

            </div>

        </div>
    )
}

export default ShowPasswordIcon