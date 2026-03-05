interface GameSettings {
  symbols: string[]
  payouts: { [key: string]: number }
  probabilities: { [symbol: string]: number }
  // Add more settings as needed
}

const defaultSettings: GameSettings = {
  symbols: ['🍒', '🍋', '🍊', '🍇', '🔔', '⭐', '💎', '7️⃣'],
  payouts: {
    '🍒🍒🍒': 10,
    '🍋🍋🍋': 20,
    '🍊🍊🍊': 30,
    '🍇🍇🍇': 40,
    '🔔🔔🔔': 50,
    '⭐⭐⭐': 100,
    '💎💎💎': 200,
    '7️⃣7️⃣7️⃣': 500,
  },
  probabilities: {
    '🍒': 1,
    '🍋': 1,
    '🍊': 1,
    '🍇': 1,
    '🔔': 1,
    '⭐': 1,
    '💎': 1,
    '7️⃣': 1,
  }
}

export function getSettings(): GameSettings {
  if (typeof window === 'undefined') return defaultSettings
  const stored = localStorage.getItem('gameSettings')
  return stored ? JSON.parse(stored) : defaultSettings
}

export function saveSettings(settings: GameSettings): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('gameSettings', JSON.stringify(settings))
  }
}