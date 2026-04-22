import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiMinus, FiRotateCcw } from 'react-icons/fi'

const Counter = () => {
    const [count, setCount] = useState(0)
    const [step, setStep] = useState(1)
    const [history, setHistory] = useState([0])

    const handleIncrement = () => {
        const newCount = count + step
        setCount(newCount)
        setHistory([...history, newCount])
    }

    const handleDecrement = () => {
        const newCount = count - step
        setCount(newCount)
        setHistory([...history, newCount])
    }

    const handleReset = () => {
        setCount(0)
        setHistory([0])
    }

    const handleUndo = () => {
        if (history.length > 1) {
            const newHistory = history.slice(0, -1)
            setHistory(newHistory)
            setCount(newHistory[newHistory.length - 1])
        }
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-3 md:p-4">
            <div className="w-full max-w-xs md:max-w-md">
                {/* Main Card */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
                >
                    {/* Header */}
                    <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-1 md:mb-2">
                        Counter App
                    </h1>
                    <p className="text-center text-sm md:text-base text-gray-600 mb-6 md:mb-8">
                        Manage your count with style
                    </p>

                    {/* Counter Display */}
                    <motion.div
                        key={count}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 md:p-8 mb-6 md:mb-8 text-center shadow-lg"
                    >
                        <p className="text-gray-200 text-xs md:text-sm uppercase tracking-widest mb-2">
                            Current Count
                        </p>
                        <motion.p
                            initial={{ scale: 1.2 }}
                            animate={{ scale: 1 }}
                            className="text-4xl md:text-6xl font-bold text-white"
                        >
                            {count}
                        </motion.p>
                    </motion.div>

                    {/* Step Control */}
                    <div className="mb-4 md:mb-6">
                        <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                            Step: {step}
                        </label>
                        <input
                            type="range"
                            min="1"
                            max="10"
                            value={step}
                            onChange={(e) => setStep(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4 md:mb-6">
                        {/* Decrement Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleDecrement}
                            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 md:py-3 px-2 md:px-4 rounded-lg flex items-center justify-center gap-1 md:gap-2 transition-colors shadow-lg text-xs md:text-base"
                        >
                            <FiMinus className="text-sm md:text-lg" />
                            <span className="hidden sm:inline">Minus</span>
                        </motion.button>

                        {/* Reset Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleReset}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
                        >
                            <FiRotateCcw className="text-lg" />
                        </motion.button>

                        {/* Increment Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleIncrement}
                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
                        >
                            <FiPlus className="text-lg" />
                            <span>Plus</span>
                        </motion.button>
                    </div>

                    {/* Undo Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleUndo}
                        disabled={history.length <= 1}
                        className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-lg transition-colors shadow-lg"
                    >
                        ↶ Undo ({history.length - 1})
                    </motion.button>

                    {/* Statistics */}
                    <div className="mt-8 bg-gray-50 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-800 mb-3">Statistics</h3>
                        <div className="grid grid-cols-3 gap-3 text-center">
                            <div>
                                <p className="text-gray-600 text-xs uppercase">Changes</p>
                                <p className="text-xl font-bold text-purple-600">
                                    {history.length - 1}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-600 text-xs uppercase">Current</p>
                                <p className="text-xl font-bold text-indigo-600">
                                    {count}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-600 text-xs uppercase">Step</p>
                                <p className="text-xl font-bold text-pink-600">
                                    {step}
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Counter