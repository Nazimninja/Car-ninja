import CarCard from '../../components/CarCard'
import cars from '../../data/cars.json'

export default function CarsPage(){
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Available Cars</h1>
        <div className="text-sm text-gray-300">Showing {cars.length} cars</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cars.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </div>
  )
}
