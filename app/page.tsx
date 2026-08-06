export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-4">

          <button className="text-2xl">
            ☰
          </button>

          <h1 className="text-xl font-extrabold text-blue-600">
            RENOVIERUNG
          </h1>

          <button className="text-2xl">
            🛒
          </button>

        </div>

        <div className="px-4 pb-4">
          <input
            type="text"
            placeholder="🔍 Rechercher un iPhone, Samsung..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          />
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-10 text-center">

        <h2 className="text-4xl font-extrabold text-gray-900">
          Technologie premium 🚀
        </h2>

        <h2 className="mt-2 text-4xl font-extrabold text-blue-600">
          Prix intelligents.
        </h2>

        <p className="mt-6 text-gray-600">
          Smartphones, ordinateurs, consoles et appareils photo neufs et d'occasion.
        </p>

        <button className="mt-8 rounded-xl bg-blue-600 px-8 py-4 text-white font-semibold">
          Découvrir les produits
        </button>

      </section>

      {/* Catégories */}
      <section className="px-4 pb-10">

        <h3 className="mb-4 text-2xl font-bold">
          Catégories
        </h3>

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-xl bg-white p-5 shadow">
            📱 iPhone
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            📱 Samsung
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            📱 Google Pixel
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            💻 MacBook
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            🎮 Consoles
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            📷 Appareils photo
          </div>

        </div>

      </section>

    </main>
  );
}
