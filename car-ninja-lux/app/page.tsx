import Link from 'next/link'
import cars from '../data/cars.json'

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative rounded-lg overflow-hidden">
        <div className="h-72 bg-gradient-to-r from-blackish via-gray-900 to-blackish flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gold">Car Ninja</h1>
            <p className="mt-3 text-gray-300">Luxury cars. Elite service. One destination.</p>
            <Link href="/cars" className="mt-6 inline-block bg-gold text-blackish px-5 py-2 rounded font-medium">Browse Cars</Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured Luxury Cars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cars.slice(0,3).map(c => (
            <article key={c.id} className="bg-neutral-900 p-4 rounded-lg shadow-lg border border-gray-800">
              <div className="h-40 bg-gray-800 flex items-center justify-center text-gray-500 mb-3">Image</div>
              <h3 className="text-lg font-semibold text-gold">{c.name}</h3>
              <p className="text-sm text-gray-300">{c.price} • {c.mileage}</p>
              <p className="mt-2 text-gray-400">{c.summary}</p>
              <div className="mt-4 flex items-center justify-between">
                <Link href={`/cars/${c.id}`} className="text-gold">View</Link>
                <span className="text-sm text-gray-400">{c.year}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 bg-neutral-900 p-6 rounded-lg border border-gray-800">
        <h3 className="text-xl font-semibold text-gold">How it works</h3>
        <ol className="mt-3 space-y-2 text-gray-300">
          <li>1. Browse curated luxury cars.</li>
          <li>2. Enquire with a click.</li>
          <li>3. Schedule a test drive or delivery.</li>
        </ol>
      </section>
    </div>
  )
}
