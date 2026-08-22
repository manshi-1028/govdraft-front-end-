'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { notifications } from '@/lib/mock-data'

export function NotificationsMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label={`Notifications, ${notifications.length} unread`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="relative"
      >
        <Bell />
        <span
          aria-hidden
          className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-aurora ring-2 ring-background"
        />
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="panel absolute right-0 z-50 mt-2 w-80 overflow-hidden bg-popover/95"
          >
            <p className="border-b border-white/[0.07] px-4 py-3 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
              Notifications
            </p>
            <ul className="divide-y divide-white/[0.05]">
              {notifications.map((item) => (
                <li key={item.id} className="px-4 py-3">
                  <p className="text-[13px] font-medium text-foreground">{item.title}</p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <span className="text-[12px] text-muted-foreground">{item.detail}</span>
                    <span className="shrink-0 font-mono text-[10px] text-muted-foreground/70">{item.time}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
