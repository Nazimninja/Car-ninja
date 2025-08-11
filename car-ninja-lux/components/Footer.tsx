export default function Footer(){ 
  return (
    <footer className="mt-12 border-t border-gray-800 bg-blackish">
      <div className="max-w-6xl mx-auto p-6 text-sm text-gray-400">
        © {new Date().getFullYear()} Car Ninja — Luxury pre-owned cars.
      </div>
    </footer>
  )
}
