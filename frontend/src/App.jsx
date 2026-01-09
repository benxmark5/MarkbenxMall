import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">

      <header className="flex justify-between items-center p-5">
        <h1 className="text-2xl font-bold">Markbenx Mall</h1>
        <div className="space-x-4">
          <button className="bg-white text-black px-4 py-2 rounded-lg">
            Login
          </button>
          <button className="bg-black text-white px-4 py-2 rounded-lg">
            Register
          </button>
        </div>
      </header>

      <section className="text-center mt-20 px-4">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Everything You Need, In One Mall
        </h2>
        <p className="max-w-xl mx-auto text-lg opacity-90">
          Computing • Electronics • Fashion • Home • Accessories • And More
        </p>
        <button className="mt-8 bg-black px-8 py-3 rounded-full text-lg">
          Start Shopping
        </button>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 mt-16">
        {[
          "💻 Computing",
          "📱 Electronics",
          "👗 Fashion",
          "🏠 Home",
          "🎧 Accessories",
          "🚗 Auto",
          "🧸 Kids",
          "📦 More"
        ].map((item) => (
          <div
            key={item}
            className="bg-white text-black p-6 rounded-xl shadow-xl text-center hover:scale-105 transition"
          >
            {item}
          </div>
        ))}
      </section>

      <footer className="text-center p-6 bg-black bg-opacity-40">
        © {new Date().getFullYear()} Markbenx Mall. All rights reserved.
      </footer>

    </div>
  );
}

export default App;
