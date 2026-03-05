'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getSettings } from '@/lib/settings'

const symbols = ['🍒', '🍋', '🍊', '🍇', '🔔', '⭐', '💎', '7️⃣'] // Fallback

interface ReelProps {
  symbols: string[]
  spinning: boolean
  finalSymbol: string
}

function Reel({ symbols, spinning, finalSymbol }: ReelProps) {
  const [currentSymbols, setCurrentSymbols] = useState([
    symbols[Math.floor(Math.random() * symbols.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
    symbols[Math.floor(Math.random() * symbols.length)],
    symbols[Math.floor(Math.random() * symbols.length)]
  ])

  useEffect(() => {
    if (spinning) {
      const interval = setInterval(() => {
        setCurrentSymbols(prev => [
          prev[1],
          prev[2],
          prev[3],
          prev[4],
          symbols[Math.floor(Math.random() * symbols.length)]
        ])
      }, 50)
      return () => clearInterval(interval)
    } else {
      setCurrentSymbols([finalSymbol, finalSymbol, finalSymbol, finalSymbol, finalSymbol])
    }
  }, [spinning, finalSymbol, symbols])

  return (
    <div className="flex flex-col items-center space-y-1 overflow-hidden h-32">
      {currentSymbols.map((symbol, index) => (
        <motion.div
          key={index}
          className="w-12 h-8 bg-white rounded flex items-center justify-center text-2xl shadow-lg"
          animate={spinning ? { y: [0, -10, 0] } : { y: 0 }}
          transition={{ duration: 0.1, repeat: spinning ? Infinity : 0 }}
        >
          {symbol}
        </motion.div>
      ))}
    </div>
  )
}

export default function SlotMachine({ id, jackpot, setJackpot, setJackpotAnimating }: { id: number, jackpot: number, setJackpot: (j: number) => void, setJackpotAnimating: (a: boolean) => void }) {
  const [reels, setReels] = useState([symbols[0], symbols[0], symbols[0]])
  const [spinning, setSpinning] = useState(false)
  const [balance, setBalance] = useState(1000)
  const [bet, setBet] = useState(10)
  const [win, setWin] = useState(0)
  const [settings, setSettings] = useState(getSettings())
  const [leverPulled, setLeverPulled] = useState(false)
  const [jackpotWon, setJackpotWon] = useState(false)

  useEffect(() => {
    const handleSettingsChange = () => setSettings(getSettings())
    window.addEventListener('storage', handleSettingsChange)
    return () => window.removeEventListener('storage', handleSettingsChange)
  }, [])

  const spin = () => {
    if (balance < bet || spinning) return
    setSpinning(true)
    setLeverPulled(true)
    setBalance(prev => prev - bet)
    setWin(0)

    // Increase jackpot
    setJackpot(prev => prev + bet * 0.1)
      // flash slot machine border every time jackpot increases
      document.getElementById(`machine-${id}`)?.classList.add('ring','ring-yellow-400')
      setTimeout(() => {
        document.getElementById(`machine-${id}`)?.classList.remove('ring','ring-yellow-400')
      }, 300)
    setTimeout(() => {
      const newReels = reels.map(() => settings.symbols[Math.floor(Math.random() * settings.symbols.length)])
      setReels(newReels)
      setSpinning(false)
      setLeverPulled(false)

      // Check for win
      const result = newReels.join('')
      const payout = settings.payouts[result] || 0
      if (payout > 0) {
        const winAmount = bet * payout
        setWin(winAmount)
        setBalance(prev => prev + winAmount)

        // Check for jackpot (all 7️⃣)
        if (result === '7️⃣7️⃣7️⃣') {
          setWin(prev => prev + jackpot)
          setBalance(prev => prev + jackpot)
          setJackpot(1000000) // Reset jackpot
          setJackpotAnimating(true)
          setJackpotWon(true)
          setTimeout(() => setJackpotWon(false), 3000)
        }
      }
    }, 2000)
  }

  return (
    <div id={`machine-${id}`} className={`relative bg-gradient-to-b from-gray-900 to-black p-6 rounded-2xl shadow-2xl w-80 border-4 border-yellow-400 ${jackpotWon ? 'animate-pulse ring-8 ring-red-500' : ''}`}>
      <motion.h2
        className="text-yellow-300 text-center mb-4 font-bold text-xl"
        whileHover={{ scale: 1.05 }}
      >
        Machine {id}
      </motion.h2>
      <div className="flex justify-center space-x-2 mb-4">
        {reels.map((reel, index) => (
          <Reel key={index} symbols={settings.symbols} spinning={spinning} finalSymbol={reel} />
        ))}
      </div>
      <div className="flex justify-between items-center mb-4 text-sm">
        <div className="text-yellow-200">
          <p>Balance: <span className="text-green-400 font-bold">${balance}</span></p>
          <p>Bet: <span className="text-red-400 font-bold">${bet}</span></p>
        </div>
        <div className="text-yellow-200">
          <p>Win: <span className="text-green-400 font-bold">${win}</span></p>
        </div>
      </div>
      <div className="flex items-center justify-center space-x-4 mb-4">
        <input
          type="number"
          value={bet}
          onChange={(e) => setBet(Number(e.target.value))}
          className="px-2 py-1 rounded bg-gray-800 text-yellow-300 border border-red-500 w-16 text-center focus:outline-none focus:border-yellow-400"
          min="1"
          max={balance}
        />
        <motion.button
          onClick={spin}
          disabled={spinning || balance < bet}
          className="relative w-12 h-24 bg-gradient-to-t from-red-600 to-yellow-500 rounded-t-full flex items-end justify-center pb-2 hover:from-red-700 hover:to-yellow-600 disabled:opacity-50 border-2 border-yellow-400"
          animate={leverPulled ? { rotate: 45 } : { rotate: 0 }}
          transition={{ duration: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="w-2 h-16 bg-yellow-400 rounded-t shadow-lg"></div>
        </motion.button>
      </div>
      <AnimatePresence>
        {win > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            className="mt-4 text-green-400 text-xl font-bold animate-bounce text-center bg-black bg-opacity-50 p-2 rounded-lg border border-yellow-400"
          >
            {jackpotWon ? '🎉 JACKPOT! ' : ''}You Win! ${win}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Additional animations */}
      <div className="flex justify-center space-x-2 mt-4">
        <motion.div
          animate={{ rotate: spinning ? 360 : 0 }}
          transition={{ duration: 1, repeat: spinning ? Infinity : 0 }}
          className="w-3 h-3 bg-yellow-400 rounded-full shadow-lg"
        />
        <motion.div
          animate={{ rotate: spinning ? -360 : 0 }}
          transition={{ duration: 1, repeat: spinning ? Infinity : 0 }}
          className="w-3 h-3 bg-red-400 rounded-full shadow-lg"
        />
        <motion.div
          animate={{ scale: spinning ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.5, repeat: spinning ? Infinity : 0 }}
          className="w-3 h-3 bg-yellow-500 rounded-full shadow-lg"
        />
      </div>
    </div>
  )
}