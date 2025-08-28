import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CurioDB - The Google of Shower Thoughts',
  description: 'Where curious minds find answers to life\'s random questions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-curious-blue to-curious-purple bg-clip-text text-transparent">
                  🚿 CurioDB
                </h1>
              </div>
              <div className="flex space-x-4">
                <a href="/" className="text-gray-700 hover:text-curious-blue transition-colors">Home</a>
                <a href="/ask" className="text-gray-700 hover:text-curious-blue transition-colors">Ask</a>
                <a href="/browse" className="text-gray-700 hover:text-curious-blue transition-colors">Browse</a>
                <a href="/components" className="text-gray-700 hover:text-curious-blue transition-colors">Components</a>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-400">© 2024 CurioDB - Where curiosity meets answers 🤔💡</p>
          </div>
        </footer>
      </body>
    </html>
  )
}