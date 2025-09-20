import React from 'react'

const page = () => {
  return (
    <div>
      <main className="min-h-screen bg-blue-50">
      <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-4">
        <h1 className="text-xl font-bold">Travel</h1>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Home</a>
          <a href="#" className="hover:underline">Destinations</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </nav>
      <section className="flex flex-col items-center text-center p-6">
        <h2 className="text-3xl font-bold mb-4">Explore The World</h2>
        <p className="mb-6 text-gray-700">Discover destinations and adventures.</p>
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
          <img src="/shari.jpg" alt="Beach" className="rounded shadow h-60" />
          <img src="/shari.jpg" alt="Mountain" className="rounded shadow h-60" />
          <img src="/shari.jpg" alt="City" className="rounded shadow h-60" />
          <img src="/shari.jpg" alt="Beach" className="rounded shadow h-60" />
          <img src="/shari.jpg" alt="Mountain" className="rounded shadow h-60" />
          <img src="/shari.jpg" alt="City" className="rounded shadow h-60" />
        </div>
      </section>
    </main>
    </div>
  )
}

export default page
