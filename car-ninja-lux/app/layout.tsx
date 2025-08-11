import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Car Ninja',
  description: 'Luxury pre-owned & premium car listings'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-blackish text-white min-h-screen font-sans">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
