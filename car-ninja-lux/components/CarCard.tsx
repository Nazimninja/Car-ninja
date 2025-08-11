import Link from 'next/link'

export default function CarCard({car}: {car: any}){
  return (
    <div className="bg-neutral-900 p-4 rounded-lg shadow border border-gray-800">
      <div className="h-44 bg-gray-800 flex items-center justify-center text-gray-500 mb-3">Image</div>
      <h3 className="text-lg font-semibold text-gold">{car.name}</h3>
      <p className="text-sm text-gray-300">{car.price} • {car.mileage}</p>
      <p className="mt-2 text-gray-400">{car.summary}</p>
      <div className="mt-4 flex items-center justify-between">
        <Link href={`/cars/${car.id}`} className="text-gold">View</Link>
        <span className="text-sm text-gray-400">{car.year}</span>
      </div>
    </div>
  )
}
