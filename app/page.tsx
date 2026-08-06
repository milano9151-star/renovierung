export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <header className="sticky top-0 bg-white border-b shadow-sm">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600">
            RENOVIERUNG
          </h1>

          <div className="flex gap-4 text-xl">
            <button>❤️</button>
            <button>👤</button>
            <button>🛒</button>
          </div>
        </div>

        <div className="px-4 pb-4">
          <input
            type="text"
            placeholder="Rechercher un iPhone, Samsung, MacBook..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3"
          />
        </div>
      </header>

      <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <h2 className="text-4xl font-extrabold">
          Technologie premium
        </h2>

        <p className="mt-4">
          Neuf • Reconditionné • Occasion
        </p>

        <button className="mt-8 rounded-xl bg-white px-8 py-4 font-bold text-blue-600">
          Acheter maintenant
        </button>
      </section>

      <section className="grid grid-cols-2 gap-4 p-4">
        <div className="rounded-xl bg-white p-5 shadow">📱 iPhone</div>
        <div className="rounded-xl bg-white p-5 shadow">📱 Samsung</div>
        <div className="rounded-xl bg-white p-5 shadow">📱 Google Pixel</div>
        <div className="rounded-xl bg-white p-5 shadow">💻 MacBook</div>
      </section>

    </main>
  );
}
