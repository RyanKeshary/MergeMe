import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { AppSessionProvider } from '@/context/SessionProvider'
import { ToastProvider } from '@/components/ui/ToastContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'MergeMe - Stop building in the dark',
  description: 'The Ultimate Campus Builder Directory. Match with elite developers, designers, and visionaries on your campus based on skills, not just majors.',
  openGraph: {
    title: 'MergeMe - Campus Builder Directory',
    description: 'Find your perfect team for hackathons and projects.',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="antialiased min-h-screen bg-black text-white selection:bg-neonGreen selection:text-black">
        <AppSessionProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AppSessionProvider>
      </body>
    </html>
  )
}
