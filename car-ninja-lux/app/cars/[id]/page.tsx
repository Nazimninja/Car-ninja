import cars from '../../../data/cars.json'
import Link from 'next/link'

export default function CarDetails({ params }: { params: { id: string } }){
  const car = cars.find(c=>c.id===params.id)
  if(!car) return <div>Car not found — <Link href="/cars">Back</Link></div>

  return (
    <div className="bg-neutral-900 p-6 rounded shadow border border-gray-800">
      <h2 className="text-2xl font-bold text-gold">{car.name}</h2>
      <p className="text-gray-300 mt-1">{car.price} • {car.mileage}</p>
      <p className="mt-4 text-gray-300">{car.summary}</p>
      <div className="mt-6 flex gap-3">
        <button className="bg-gold text-blackish px-4 py-2 rounded">Enquire</button>
        <Link href="/cars" className="text-gold">Back to list</Link>
      </div>
    </div>
  )
}
