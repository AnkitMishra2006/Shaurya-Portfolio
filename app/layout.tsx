import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Shaurya Shandilya - Law Student Portfolio',
  description: 'Portfolio of Shaurya Shandilya, a dedicated law student showcasing academic achievements, internships, and legal projects.',
  generator: 'Next.js',
  icons: {
    icon: [
      {
        url: '/shaurya_shandilya_logo-light.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/shaurya_shandilya_logo-dark.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/shaurya_shandilya_logo-light.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/shaurya_shandilya_logo-light.png',
  },
  keywords: [
    'Shaurya Shandilya',
    'Law Student',
    'Legal Portfolio',
    'Internships',
    'Academic Achievements',
    'Legal Projects',
    'Resume',
    'Contact Information',
  ],
  
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
