import Link from 'next/link'

export default function Navbar(){
  return (
    <nav className="bg-blackish">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold text-gold">Car Ninja</Link>
        <div className="space-x-6">
          <Link href="/cars" className="text-gray-300 hover:text-gold">Cars</Link>
          <Link href="/contact" className="text-gray-300 hover:text-gold">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
