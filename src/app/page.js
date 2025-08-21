import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white">
        <h1 className="text-2xl font-bold">Job Task</h1>
        <div className="space-x-4">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/products" className="hover:underline">Products</Link>
          <Link href="/login" className="hover:underline">Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center bg-gray-100 py-16">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Welcome to Job Task Project
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Explore products and manage them after login.
        </p>
        <Link
          href="/products"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          View Products
        </Link>
      </section>

      {/* Product Highlights */}
      <section className="py-12 px-6 bg-white">
        <h3 className="text-2xl font-semibold text-center mb-8">Product Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border rounded-lg shadow p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-bold">Laptop</h4>
            <p className="text-gray-600">High performance for work & study.</p>
          </div>
          <div className="border rounded-lg shadow p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-bold">Phone</h4>
            <p className="text-gray-600">Stay connected anywhere anytime.</p>
          </div>
          <div className="border rounded-lg shadow p-6 text-center hover:shadow-lg transition">
            <h4 className="text-xl font-bold">Headphones</h4>
            <p className="text-gray-600">Crystal clear sound & noise cancellation.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white text-center py-4">
        <p>&copy; {new Date().getFullYear()} Job Task Project. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
