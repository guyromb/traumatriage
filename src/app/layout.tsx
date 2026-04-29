import type { Metadata } from 'next'
import { Nunito } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { HeartPulse, Menu, X } from 'lucide-react'

const nunito = Nunito({ 
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TraumaTriage',
  description: 'Anonymous peer-support platform for healthcare workers with shift-based anonymity and smart peer matching',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className={`${nunito.className} font-sans antialiased bg-stone-50 text-stone-800`}>
        <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8FA68E] text-white shadow-sm">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-stone-900">TraumaTriage</span>
            </Link>

            <nav className="hidden md:flex md:items-center md:gap-8">
              <Link 
                href="/" 
                className="text-sm font-medium text-stone-600 transition-colors hover:text-[#8FA68E]"
              >
                Home
              </Link>
              <Link 
                href="/dashboard" 
                className="text-sm font-medium text-stone-600 transition-colors hover:text-[#8FA68E]"
              >
                Dashboard
              </Link>
              <div className="flex items-center gap-3">
                <Link 
                  href="/auth"
                  className="rounded-full border-2 border-[#8FA68E] px-5 py-2 text-sm font-semibold text-[#8FA68E] transition-all hover:bg-[#8FA68E] hover:text-white"
                >
                  Login
                </Link>
                <Link 
                  href="/auth"
                  className="rounded-full bg-[#8FA68E] px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#7a8f79] hover:shadow-lg"
                >
                  Get Started
                </Link>
              </div>
            </nav>

            <div className="flex items-center md:hidden">
              <input 
                type="checkbox" 
                id="mobile-menu" 
                className="peer hidden" 
              />
              <label 
                htmlFor="mobile-menu" 
                className="cursor-pointer p-2 text-stone-600 transition-colors hover:text-[#8FA68E]"
              >
                <Menu className="h-6 w-6 peer-checked:hidden" />
                <X className="hidden h-6 w-6 peer-checked:block" />
              </label>
              
              <div className="absolute left-0 right-0 top-16 hidden flex-col border-b border-stone-200 bg-white p-4 shadow-lg peer-checked:flex md:hidden">
                <nav className="flex flex-col gap-2">
                  <Link 
                    href="/" 
                    className="rounded-lg px-4 py-3 text-base font-medium text-stone-600 transition-colors hover:bg-stone-50 hover:text-[#8FA68E]"
                  >
                    Home
                  </Link>
                  <Link 
                    href="/dashboard" 
                    className="rounded-lg px-4 py-3 text-base font-medium text-stone-600 transition-colors hover:bg-stone-50 hover:text-[#8FA68E]"
                  >
                    Dashboard
                  </Link>
                  <div className="mt-2 flex flex-col gap-3 border-t border-stone-100 pt-4">
                    <Link 
                      href="/auth"
                      className="rounded-lg border-2 border-[#8FA68E] px-4 py-3 text-center text-base font-semibold text-[#8FA68E] transition-all hover:bg-[#8FA68E] hover:text-white"
                    >
                      Login
                    </Link>
                    <Link 
                      href="/auth"
                      className="rounded-lg bg-[#8FA68E] px-4 py-3 text-center text-base font-semibold text-white transition-all hover:bg-[#7a8f79]"
                    >
                      Get Started
                    </Link>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>

        <footer className="border-t border-stone-200 bg-white py-8">
          <div className="mx-auto max-w-7xl px-4 text-center text-sm text-stone-500 sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} TraumaTriage. Anonymous peer support for healthcare workers.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}