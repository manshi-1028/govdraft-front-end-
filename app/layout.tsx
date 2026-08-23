import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ToastProvider } from "@/components/ui/toast-drawer-system";
import { AuroraBackground } from "@/components/aurora-background"
import { PageTransition } from "@/components/ui/page-transition";
import { GovChatAssistant } from "@/components/ui/govchat-assistant";
import { KeyboardShortcuts } from "@/components/ui/keyboard-shortcuts";
import { CommandPalette } from "@/components/ui/command-palette"
import { ToastProvider } from "@/components/ui/toast-provider"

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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`bg-[#030712] ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="text-white font-sans antialiased min-h-screen bg-[#030712]">
        <AuroraBackground />
        
        <ToastProvider>
          <PageTransition>{children}</PageTransition>
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ToastProvider>

        {/* Global floating UI */}
        <GovChatAssistant />
        <CommandPalette />
        <KeyboardShortcuts />
      </body>
    </html>
  )
}
