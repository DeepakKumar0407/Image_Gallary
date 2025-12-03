import NavBar from './components/navBar'
import './globals.css'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Next js gallery',
  description: 'Next js gallery',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <NavBar/>
        <main className = "max-w-6x1 mx-auto">        
          {children}
        </main>
      </body>
    </html>
  )
}
