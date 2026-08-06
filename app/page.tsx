export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">
            RENOVIERUNG
          </h1>

          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
            Mon compte
          </button>
        </div>
      </header>

      <section className="px-6 py-16 text-center">
        <h2 className="text-5xl font-extrabold text-gray-900">
          Technologie premium.
        </h2>

        <h2 className="mt-2 text-5xl font-extrabold text-blue-600">
          Prix intelligents.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Smartphones, ordinateurs, consoles et appareils photo neufs et
          d'occasion en Allemagne, Suisse et Autriche.
        </p>

        <button className="mt-8 rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white">
          Découvrir les produits
        </button>
      </section>
    </main>
  );
}
