import { NextRequest, NextResponse } from 'next/server'
import { getSettings, saveSettings } from '@/lib/settings'
import { verifyToken } from '@/lib/auth'

export async function GET() {
  const settings = getSettings()
  return NextResponse.json(settings)
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !verifyToken(authHeader.replace('Bearer ', ''))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const settings = await request.json()
  saveSettings(settings)
  return NextResponse.json({ success: true })
}