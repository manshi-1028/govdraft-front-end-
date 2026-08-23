import { NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: Request) {
  const { email, password } = await req.json()

  // Demo credentials
  if (email === 'priya.sharma@meity.gov.in' && password === 'SecurePass123!') {
    const token = crypto.randomBytes(32).toString('hex')
    
    return NextResponse.json({
      token,
      user: {
        id: 'usr_001',
        name: 'Priya Sharma',
        email: 'priya.sharma@meity.gov.in',
        initials: 'PS',
        department: 'MeitY',
        role: 'ADMIN',
        clearance: 'TOP_SECRET',
      },
      sessionId: 'sess_' + crypto.randomBytes(8).toString('hex'),
      mfaVerified: true,
      ipWhitelisted: true,
    })
  }

  if (email === 'rajesh.kumar@mod.gov.in' && password === 'SecurePass123!') {
    const token = crypto.randomBytes(32).toString('hex')
    
    return NextResponse.json({
      token,
      user: {
        id: 'usr_002',
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@mod.gov.in',
        initials: 'RK',
        department: 'MoD',
        role: 'OFFICER',
        clearance: 'SECRET',
      },
      sessionId: 'sess_' + crypto.randomBytes(8).toString('hex'),
      mfaVerified: true,
      ipWhitelisted: true,
    })
  }

  return NextResponse.json(
    { error: 'Authentication failed. Invalid credentials or insufficient clearance.' },
    { status: 401 }
  )
}
