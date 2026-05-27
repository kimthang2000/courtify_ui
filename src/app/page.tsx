import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-2xl font-bold text-gray-900">Courtify</div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
              Sign in
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6">
        <div className="max-w-3xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Welcome to Courtify
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Your all-in-one platform for managing court cases, scheduling hearings,
            and tracking legal documents efficiently.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/login"
              className="rounded-lg bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Get Started
            </Link>
            <a
              href="#"
              className="rounded-lg border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
            >
              Learn More
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
