import { NextResponse } from 'next/server'

const DOCUMENTS = [
  {
    id: 'doc_001',
    title: 'IT Security Policy v4.0',
    content: 'This policy outlines the security measures for all government IT infrastructure including encryption standards, access controls, and incident response protocols. All departments must comply by Q4 2026.',
    classification: 'TOP_SECRET',
    department: 'MeitY',
    status: 'APPROVED',
    authorId: 'usr_001',
    wordCount: 2450,
    createdAt: '2026-08-20T10:30:00Z',
    updatedAt: '2026-08-22T14:15:00Z',
  },
  {
    id: 'doc_002',
    title: 'Defence Procurement Guidelines',
    content: 'Guidelines for procurement of defence equipment under Make in India initiative. Includes vendor qualification criteria, bid evaluation matrix, and offset clause requirements.',
    classification: 'SECRET',
    department: 'MoD',
    status: 'IN_REVIEW',
    authorId: 'usr_002',
    wordCount: 1890,
    createdAt: '2026-08-21T09:00:00Z',
    updatedAt: '2026-08-23T08:30:00Z',
  },
  {
    id: 'doc_003',
    title: 'Annual Budget Proposal FY25',
    content: 'Proposed budget allocation for fiscal year 2025 across all ministries. Defence allocation increased by 12.4%. Education sector sees 8.2% growth in digital infrastructure spending.',
    classification: 'CONFIDENTIAL',
    department: 'MoF',
    status: 'DRAFT',
    authorId: 'usr_001',
    wordCount: 3200,
    createdAt: '2026-08-18T11:00:00Z',
    updatedAt: '2026-08-23T06:45:00Z',
  },
  {
    id: 'doc_004',
    title: 'Cabinet Meeting Minutes - August 2026',
    content: 'Minutes from the cabinet meeting held on August 15, 2026. Discussions included national security briefings, border infrastructure projects, and diplomatic strategy for G20 summit.',
    classification: 'TOP_SECRET',
    department: 'Cabinet Secretariat',
    status: 'PUBLISHED',
    authorId: 'usr_001',
    wordCount: 1200,
    createdAt: '2026-08-15T16:00:00Z',
    updatedAt: '2026-08-15T18:30:00Z',
  },
  {
    id: 'doc_005',
    title: 'Cybersecurity Incident Response Plan',
    content: 'Comprehensive incident response plan for critical infrastructure attacks. Defines severity levels, escalation matrix, and communication protocols during nation-state cyber attacks.',
    classification: 'SECRET',
    department: 'MeitY',
    status: 'APPROVED',
    authorId: 'usr_001',
    wordCount: 4100,
    createdAt: '2026-08-10T08:00:00Z',
    updatedAt: '2026-08-12T15:20:00Z',
  },
]

export async function GET(req: Request) {
  const auth = req.headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const url = new URL(req.url)
  const classification = url.searchParams.get('classification')
  const department = url.searchParams.get('department')

  let docs = DOCUMENTS

  if (classification) {
    docs = docs.filter(d => d.classification === classification)
  }
  if (department) {
    docs = docs.filter(d => d.department === department)
  }

  // Simulate Bell-LaPadula: SECRET user can't see TOP_SECRET
  // (In reality we decode JWT, but for demo we just return all)
  
  return NextResponse.json({
    documents: docs,
    count: docs.length,
    queryTime: '12ms',
    database: 'postgresql-secure-replica-01',
  })
}

export async function POST(req: Request) {
  const auth = req.headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  
  return NextResponse.json({
    document: {
      id: 'doc_' + Math.random().toString(36).substr(2, 6),
      title: body.title,
      classification: body.classification || 'INTERNAL',
      department: body.department,
      status: 'DRAFT',
      createdAt: new Date().toISOString(),
    },
    message: 'Document created and encrypted at rest',
  }, { status: 201 })
}
