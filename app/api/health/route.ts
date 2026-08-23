import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'E-Sutraधार Secure API',
    version: '2.4.0',
    database: 'postgresql-15-secure',
    blockchain: 'hyperledger-fabric-active',
    encryption: 'aes-256-gcm',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV === 'production' ? 'production' : 'development',
  })
}
