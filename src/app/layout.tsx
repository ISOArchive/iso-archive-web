import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { NavBar } from '@/components/navbar'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/theme'
import { SWRConfig } from 'swr'
import { Footer } from '@/components/footer'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'ISO Archive',
  description: 'A collection of ISOs for various operating systems'
}

export default function RootLayout ({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <SWRConfig
          value={{
            keepPreviousData: true
          }}
        >
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            <div className='container mx-auto px-4'>
              <NavBar />
              {children}
            </div>
            <Toaster />
            <Footer />
          </ThemeProvider>
        </SWRConfig>
      </body>
    </html>
  )
}
