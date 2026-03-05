'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { verifyPassword, generateToken, verifyToken } from '@/lib/auth'
import { getSettings, saveSettings, GameSettings } from '@/lib/settings'

interface AdminPanelProps {
  isLoggedIn: boolean
  setIsLoggedIn: (loggedIn: boolean) => void
}

export default function AdminPanel({ isLoggedIn, setIsLoggedIn }: AdminPanelProps) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [settings, setSettings] = useState<GameSettings>(getSettings())

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token && verifyToken(token)) {
      setIsLoggedIn(true)
    }
  }, [setIsLoggedIn])

  const handleLogin = async () => {
    if (verifyPassword(password)) {
      const token = generateToken()
      localStorage.setItem('adminToken', token)
      setIsLoggedIn(true)
      setError('')
    } else {
      setError('Invalid password')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setIsLoggedIn(false)
  }

  const handleSaveSettings = () => {
    saveSettings(settings)
    alert('Settings saved!')
  }

  if (!isLoggedIn) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 50 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-8 p-8 bg-gradient-to-br from-black via-red-900 to-yellow-600 rounded-2xl shadow-2xl max-w-md mx-auto border-4 border-yellow-400"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold mb-6 text-yellow-300 text-center"
        >
          🔐 Admin Access
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            className="w-full px-4 py-3 bg-black text-yellow-300 border-2 border-red-500 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
          />
        </motion.div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={handleLogin}
          className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-yellow-500 text-black font-bold rounded-lg hover:from-red-700 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🚀 Login
        </motion.button>
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-red-400 mt-4 text-center font-semibold"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="mt-8 p-8 bg-gradient-to-br from-black via-red-900 to-yellow-600 rounded-2xl shadow-2xl max-w-4xl mx-auto border-4 border-yellow-400"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-between items-center mb-8"
      >
        <h2 className="text-4xl font-bold text-yellow-300 flex items-center">
          <span className="mr-3">🎰</span> Admin Control Panel
        </h2>
        <motion.button
          onClick={handleLogout}
          className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-800 text-white font-bold rounded-lg hover:from-red-700 hover:to-red-900 transition-all duration-300 transform hover:scale-105 shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🚪 Logout
        </motion.button>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-8"
      >
        <div className="bg-black bg-opacity-50 p-6 rounded-xl border-2 border-red-500">
          <motion.h3
            className="text-2xl font-bold mb-4 text-yellow-300 flex items-center"
            whileHover={{ scale: 1.02 }}
          >
            ⚙️ Game Settings
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <label className="block text-yellow-200 mb-2 font-semibold">
                Symbols (comma-separated):
              </label>
              <input
                type="text"
                value={settings.symbols.join(', ')}
                onChange={(e) => setSettings({ ...settings, symbols: e.target.value.split(', ') })}
                className="w-full px-4 py-3 bg-gray-800 text-yellow-300 border-2 border-red-500 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="md:col-span-1"
            >
              <motion.button
                onClick={handleSaveSettings}
                className="w-full px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                💾 Save Settings
              </motion.button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mt-6"
          >
            <h4 className="text-xl font-bold mb-4 text-yellow-200">Payouts:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(settings.payouts).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="bg-red-900 p-4 rounded-lg border border-yellow-400"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 215, 0, 0.5)" }}
                >
                  <div className="text-yellow-300 text-center mb-2">{key}</div>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setSettings({
                      ...settings,
                      payouts: { ...settings.payouts, [key]: Number(e.target.value) }
                    })}
                    className="w-full px-2 py-1 bg-black text-yellow-300 border border-red-500 rounded text-center focus:outline-none focus:border-yellow-400"
                  />
                </motion.div>
              ))}
            </div>
+            <motion.div
+              initial={{ opacity: 0, y: 20 }}
+              animate={{ opacity: 1, y: 0 }}
+              transition={{ delay: 1.4 }}
+              className="mt-6"
+            >
+              <h4 className="text-xl font-bold mb-4 text-yellow-200">Probabilities:</h4>
+              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
+                {Object.entries(settings.probabilities).map(([sym, val], idx) => (
+                  <motion.div
+                    key={sym}
+                    initial={{ opacity: 0, scale: 0.8 }}
+                    animate={{ opacity: 1, scale: 1 }}
+                    transition={{ delay: 1.6 + idx * 0.1 }}
+                    className="bg-red-900 p-4 rounded-lg border border-yellow-400"
+                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 215, 0, 0.5)" }}
+                  >
+                    <div className="text-yellow-300 text-center mb-2">{sym}</div>
+                    <input
+                      type="number"
+                      value={val}
+                      min="0"
+                      step="0.1"
+                      onChange={(e) => setSettings({
+                        ...settings,
+                        probabilities: { ...settings.probabilities, [sym]: Number(e.target.value) }
+                      })}
+                      className="w-full px-2 py-1 bg-black text-yellow-300 border border-red-500 rounded text-center focus:outline-none focus:border-yellow-400"
+                    />
+                  </motion.div>
+                ))}
+              </div>
+            </motion.div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="bg-black bg-opacity-50 p-6 rounded-xl border-2 border-red-500 text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-yellow-300">🎉 Jackpot System</h3>
          <p className="text-yellow-200 mb-4">Progressive Jackpot grows with each spin!</p>
          <motion.div
            className="text-6xl font-bold text-yellow-400 mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            $1,000,000
          </motion.div>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-red-600 transition-all duration-300 transform hover:scale-110 shadow-lg"
            whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(255, 215, 0, 0.8)" }}
            whileTap={{ scale: 0.9 }}
          >
            🎰 Trigger Jackpot Animation
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}