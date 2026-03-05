// Client-side auth for static hosting
const ADMIN_PASSWORD = 'admin123' // In production, this should be server-side

export function verifyPassword(password: string): boolean {
  return password === ADMIN_PASSWORD
}

export function generateToken(): string {
  return btoa('admin-token-' + Date.now()) // Simple token
}

export function verifyToken(token: string): boolean {
  return token.startsWith('admin-token-')
}