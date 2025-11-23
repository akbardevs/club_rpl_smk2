import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Club RPL SMKN 2 Makassar',
  description: 'A place to learn, create, and connect - Programming Club',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}