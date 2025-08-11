export default function Contact(){
  return (
    <div className="bg-neutral-900 p-6 rounded shadow max-w-xl">
      <h2 className="text-2xl font-bold text-gold">Contact Car Ninja</h2>
      <p className="mt-2 text-gray-300">This contact form is demo-only (no backend).</p>
      <form className="mt-4 space-y-3" onSubmit={(e)=>e.preventDefault()}>
        <input className="w-full border rounded p-2 bg-blackish text-white" placeholder="Your name"/>
        <input className="w-full border rounded p-2 bg-blackish text-white" placeholder="Email"/>
        <textarea className="w-full border rounded p-2 bg-blackish text-white" placeholder="Message"/>
        <button className="bg-gold text-blackish px-4 py-2 rounded">Send</button>
      </form>
    </div>
  )
}
