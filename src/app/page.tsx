'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SlotMachine from '@/components/SlotMachine'
import AdminPanel from '@/components/AdminPanel'

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [jackpot, setJackpot] = useState(1000000)
  const [jackpotAnimating, setJackpotAnimating] = useState(false)

  const Confetti = () => {
    const pieces = Array.from({ length: 20 })
    return (
      <div className="pointer-events-none absolute inset-0">
        {pieces.map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-4 bg-yellow-400 absolute"
            style={{ left: `${Math.random() * 100}%` }}
            initial={{ y: -10, rotate: 0, opacity: 1 }}
            animate={{ y: 200 + Math.random() * 100, rotate: 360, opacity: 0 }}
            transition={{ duration: 2 + Math.random(), ease: 'easeOut' }}
          />
        ))}
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-red-900 to-yellow-900 py-8">
      <div className="text-center mb-8">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold text-yellow-300 animate-pulse mb-4"
        >
          🎰 Casino Slot Machines
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-gradient-to-r from-yellow-500 to-red-500 p-6 rounded-2xl shadow-2xl inline-block"
        >
          <h2 className="text-3xl font-bold text-black mb-2">🏆 PROGRESSIVE JACKPOT</h2>
          <motion.div
            className="text-6xl font-bold text-yellow-300 relative"
            animate={jackpotAnimating ? {
              scale: [1, 1.2, 1.5, 1.2, 1],
              color: ['#FFD700', '#FF0000', '#FFD700', '#FF0000', '#FFD700']
            } : { scale: 1 }}
            transition={{ duration: 2, repeat: jackpotAnimating ? 3 : 0 }}
            onAnimationComplete={() => setJackpotAnimating(false)}
          >
            ${jackpot.toLocaleString()}
            {jackpotAnimating && <Confetti />}
          </motion.div>
        </motion.div>
      </div>
      <div className="flex justify-center space-x-8 flex-wrap">
        <SlotMachine id={1} jackpot={jackpot} setJackpot={setJackpot} setJackpotAnimating={setJackpotAnimating} />
        <SlotMachine id={2} jackpot={jackpot} setJackpot={setJackpot} setJackpotAnimating={setJackpotAnimating} />
        <SlotMachine id={3} jackpot={jackpot} setJackpot={setJackpot} setJackpotAnimating={setJackpotAnimating} />
      </div>
      <div className="text-center mt-8">
        <button
          onClick={() => setShowAdmin(!showAdmin)}
          className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-red-500 text-black font-bold rounded-lg hover:from-yellow-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          {showAdmin ? 'Back to Game' : 'Admin Panel'}
        </button>
        {showAdmin && (
          <AdminPanel
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
          />
        )}
      </div>
    </main>
  )
}