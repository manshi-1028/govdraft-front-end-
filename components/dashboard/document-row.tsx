import { FileText } from 'lucide-react'

export type DocStatus = 'Under Review' | 'Draft' | 'Approved' | 'Rejected'

export interface DocumentItem {
  id: string
  name: string
  status: DocStatus
  updated: string
  author: string
}

const statusStyles: Record<DocStatus, string> = {
  'Under Review': 'border-warning/25 bg-warning/10 text-warning',
  Draft: 'border-white/12 bg-white/[0.05] text-muted-foreground',
  Approved: 'border-success/25 bg-success/10 text-success',
  Rejected: 'border-destructive/25 bg-destructive/10 text-destructive',
}

function fileAccent(name: string) {
  if (name.endsWith('.pdf')) return 'text-destructive'
  if (name.endsWith('.docx')) return 'text-primary'
  return 'text-muted-foreground'
}

export function DocumentRow({ doc }: { doc: DocumentItem }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-white/[0.08] hover:bg-white/[0.03]">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-[9px] border border-white/10 bg-white/[0.05]">
        <FileText aria-hidden className={`size-4 ${fileAccent(doc.name)}`} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium text-foreground">{doc.name}</p>
        <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{doc.author}</p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium tracking-wide ${statusStyles[doc.status]}`}
        >
          {doc.status}
        </span>
        <span className="font-mono text-[10px] tracking-tight text-muted-foreground">
          {doc.updated}
        </span>
      </div>
    </div>
  )
}
