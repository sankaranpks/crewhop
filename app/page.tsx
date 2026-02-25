export default function Home() {
  return (
    <div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">

        <div className="absolute inset-0 bg-[url('/bike-bg.jpg')] bg-cover bg-center opacity-20"></div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-orange-500 mb-6">
            Ride Beyond Limits
          </h1>

          <p className="text-xl md:text-2xl max-w-3xl mb-8 text-gray-300">
            Curated Motorcycle Camps & Premium Riding Experiences
            aligned with global long weekends.
          </p>

          <div className="space-x-4">
            <a href="/rides" className="bg-orange-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-600 transition">
              Explore Rides
            </a>

            <a href="/terms" className="border border-orange-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-500 hover:text-black transition">
              Learn More
            </a>
          </div>
        </div>

      </section>

      {/* Featured Section */}
      <section className="py-20 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-12">
          Upcoming Featured Ride
        </h2>

        <div className="max-w-4xl mx-auto bg-black p-8 rounded-2xl shadow-lg border border-gray-800">
          <h3 className="text-2xl font-semibold text-orange-400 mb-4">
            Western Ghats Long Weekend Ride
          </h3>

          <p className="text-gray-300 mb-6">
            2 Nights • 3 Days • Premium Camps • Guided Ride
          </p>

          <button className="bg-orange-500 px-6 py-3 rounded-lg hover:bg-orange-600">
            Reserve Your Slot
          </button>
        </div>
      </section>

    </div>
  );
}