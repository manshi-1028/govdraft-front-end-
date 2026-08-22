import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { PageTransition } from "@/components/ui/page-transition";
import { GovChatAssistant } from "@/components/ui/govchat-assistant";
import { KeyboardShortcuts } from "@/components/ui/keyboard-shortcuts";
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ToastProvider } from "@/components/ui/toast-drawer-system";
import { AuroraBackground } from "@/components/aurora-background"
import { PageTransition } from "@/components/ui/page-transition";
import { GovChatAssistant } from "@/components/ui/govchat-assistant";
import { KeyboardShortcuts } from "@/components/ui/keyboard-shortcuts";
import Link from 'next/link'
import { 
  LayoutDashboard, 
  FileText, 
  PenTool, 
  Shield, 
  ClipboardList, 
  Settings, 
  Brain,
} from 'lucide-react'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GovDraft — Security',
  description: 'GovDraft is a secure workspace for managing authentication, active sessions, security controls, and audit activity across government document workflows.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#030712',
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/drafts', label: 'Drafts', icon: PenTool },
  { href: '/security', label: 'Security', icon: Shield },
  { href: '/audit-logs', label: 'Audit Logs', icon: ClipboardList },
  { href: '/intelligence', label: 'Intelligence', icon: Brain },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-[#030712] ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="text-white font-sans antialiased flex min-h-screen">
        <AuroraBackground />
        
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-white/[0.02] backdrop-blur-xl border-r border-white/[0.08] flex flex-col relative z-10">
          <div className="p-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                <Shield className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">GovDraft</span>
            </div>
          </div>
          
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/[0.06] transition-all group"
              >
                <item.icon className="w-4 h-4 group-hover:text-cyan-400 transition-colors" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          
          <div className="p-4 border-t border-white/[0.08]">
            <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-3">
              <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">System Status</div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs text-emerald-400 font-mono">Operational</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 relative z-10 overflow-y-auto">
          <ToastProvider>
            <PageTransition>{children}</PageTransition>
            {process.env.NODE_ENV === 'production' && <Analytics />}
          </ToastProvider>
        </main>

        {/* Global UI Layer — floats over everything */}
        <GovChatAssistant />
        <KeyboardShortcuts />
      </body>
    </html>
  )
}
