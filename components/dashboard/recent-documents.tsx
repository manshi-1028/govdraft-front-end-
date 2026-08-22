import { DocumentRow, type DocumentItem } from '@/components/dashboard/document-row'

const documents: DocumentItem[] = [
  {
    id: 'doc-1',
    name: 'classified-budget-2026.pdf',
    status: 'Under Review',
    updated: '2 hours ago',
    author: 'Sarah Chen',
  },
  {
    id: 'doc-2',
    name: 'infrastructure-proposal-v3.docx',
    status: 'Draft',
    updated: '5 hours ago',
    author: 'You',
  },
  {
    id: 'doc-3',
    name: 'security-audit-q3.pdf',
    status: 'Approved',
    updated: 'Yesterday',
    author: 'Amara Whitfield',
  },
  {
    id: 'doc-4',
    name: 'policy-update-draft.docx',
    status: 'Rejected',
    updated: '2 days ago',
    author: 'Marcus Johnson',
  },
  {
    id: 'doc-5',
    name: 'procurement-request-aug.pdf',
    status: 'Under Review',
    updated: '3 days ago',
    author: 'Sarah Chen',
  },
]

export function RecentDocuments() {
  return (
    <section aria-labelledby="recent-documents-heading" className="panel p-5">
      <div className="mb-4">
        <h2 id="recent-documents-heading" className="text-[15px] font-semibold text-foreground">
          Recent Documents
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
          Latest drafts and documents in your workspace.
        </p>
      </div>

      <div className="flex flex-col gap-0.5">
        {documents.map((doc) => (
          <DocumentRow key={doc.id} doc={doc} />
        ))}
      </div>
    </section>
  )
}
