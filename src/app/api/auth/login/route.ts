import { NextRequest, NextResponse } from 'next/server'
import { verifyPassword, generateToken } from '@/lib/auth'

export async function POST(request: NextRequest) {
  const { password } = await request.json()

  if (await verifyPassword(password)) {
    const token = generateToken()
    return NextResponse.json({ token })
  } else {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
  }
}