import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiDelete } from 'react-icons/fi'

const Calculator = () => {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)
  const [history, setHistory] = useState([])

  const handleNumberClick = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (op) => {
    const currentValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(currentValue)
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation)
      setDisplay(String(result))
      setPreviousValue(result)
    }

    setOperation(op)
    setWaitingForNewValue(true)
  }

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return prev / current
      case '%':
        return prev % current
      default:
        return current
    }
  }

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display)
      const result = calculate(previousValue, currentValue, operation)
      
      // Add to history
      const historyEntry = `${previousValue} ${operation} ${currentValue} = ${result}`
      setHistory([historyEntry, ...history.slice(0, 9)])

      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  const toggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(-value))
  }

  const handlePercent = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
    },
    tap: { scale: 0.95 },
  }

  const Button = ({ children, onClick, className, variant = 'default' }) => {
    const baseClass = 'font-semibold text-lg rounded-lg transition-all'
    const variants = {
      default: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
      operator: 'bg-orange-500 text-white hover:bg-orange-600',
      equals: 'bg-green-500 text-white hover:bg-green-600',
      clear: 'bg-red-500 text-white hover:bg-red-600',
    }

    return (
      <motion.button
        variants={buttonVariants}
        whileHover="hover"
        whileTap="tap"
        onClick={onClick}
        className={`${baseClass} ${variants[variant]} ${className}`}
      >
        {children}
      </motion.button>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="flex gap-6 w-full max-w-4xl">
        {/* Calculator */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white rounded-2xl shadow-2xl p-6"
        >
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Calculator</h1>

          {/* Display */}
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-6 mb-6 text-right"
          >
            <p className="text-gray-400 text-sm mb-2">
              {previousValue !== null && operation
                ? `${previousValue} ${operation}`
                : ''}
            </p>
            <p className="text-white text-5xl font-bold break-words">
              {display}
            </p>
          </motion.div>

          {/* Buttons Grid */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            {/* Row 1 */}
            <Button onClick={handleClear} variant="clear" className="col-span-2 py-3">
              Clear
            </Button>
            <Button onClick={handlePercent} variant="operator" className="py-3">
              %
            </Button>
            <Button onClick={() => handleOperation('/')} variant="operator" className="py-3">
              ÷
            </Button>

            {/* Row 2 */}
            <Button onClick={() => handleNumberClick(7)} className="py-3">
              7
            </Button>
            <Button onClick={() => handleNumberClick(8)} className="py-3">
              8
            </Button>
            <Button onClick={() => handleNumberClick(9)} className="py-3">
              9
            </Button>
            <Button onClick={() => handleOperation('*')} variant="operator" className="py-3">
              ×
            </Button>

            {/* Row 3 */}
            <Button onClick={() => handleNumberClick(4)} className="py-3">
              4
            </Button>
            <Button onClick={() => handleNumberClick(5)} className="py-3">
              5
            </Button>
            <Button onClick={() => handleNumberClick(6)} className="py-3">
              6
            </Button>
            <Button onClick={() => handleOperation('-')} variant="operator" className="py-3">
              −
            </Button>

            {/* Row 4 */}
            <Button onClick={() => handleNumberClick(1)} className="py-3">
              1
            </Button>
            <Button onClick={() => handleNumberClick(2)} className="py-3">
              2
            </Button>
            <Button onClick={() => handleNumberClick(3)} className="py-3">
              3
            </Button>
            <Button onClick={() => handleOperation('+')} variant="operator" className="py-3">
              +
            </Button>

            {/* Row 5 */}
            <Button onClick={() => handleNumberClick(0)} className="col-span-2 py-3">
              0
            </Button>
            <Button onClick={handleDecimal} className="py-3">
              .
            </Button>
            <Button onClick={handleEquals} variant="equals" className="py-3">
              =
            </Button>
          </div>

          {/* Additional Functions */}
          <div className="grid grid-cols-3 gap-3">
            <Button onClick={toggleSign} className="py-2 text-sm">
              +/−
            </Button>
            <Button onClick={handleBackspace} className="py-2">
              <FiDelete className="mx-auto" size={20} />
            </Button>
            <Button onClick={() => handleOperation('%')} variant="operator" className="py-2">
              Mod
            </Button>
          </div>
        </motion.div>

        {/* History */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-1 bg-white rounded-2xl shadow-2xl p-6 hidden lg:block"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">History</h2>
          
          {history.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <p className="text-lg">No calculations yet</p>
              <p className="text-sm mt-2">Your calculation history will appear here</p>
            </div>
          ) : (
            <div className="space-y-2">
              {history.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 border-l-4 border-blue-500"
                >
                  <p className="text-gray-700 font-mono text-sm break-all">
                    {entry}
                  </p>
                </motion.div>
              ))}
            </div>
          )}

          {history.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setHistory([])}
              className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Clear History
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Calculator
