import "./globals.css";

export const metadata = {
  title: "Crewhop",
  description: "Curated Motorcycle Camps & Mobility Experiences",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        {/* Navbar */}
        <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-orange-500">
            <a href="/">Crewhop</a>
          </h1>
          <div className="space-x-8 hidden md:block">
            <a href="/" className="hover:text-orange-400">Home</a>
            <a href="/terms" className="hover:text-orange-400">Terms</a>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer className="text-center py-10 border-t border-gray-800 space-y-3">
          <p className="text-gray-500">
            © 2026 Crewhop. All Rights Reserved.
          </p>
          <p className="text-gray-400 text-sm">
            In association with Chennai Vaasi Bike Accessories.
          </p>
        </footer>{/* Footer */}
<footer className="text-center py-10 border-t border-gray-800 space-y-4">

  <p className="text-gray-500">
    © 2026 Crewhop. All Rights Reserved.
  </p>

  <div className="flex flex-col items-center space-y-3">
    <p className="text-gray-400 text-sm">
      In association with
    </p>

    <img
      src="/chennai-vaasi.png"
      alt="Chennai Vaasi Bike Accessories"
      className="w-24 h-24 rounded-full bg-white p-2"
    />

    <p className="text-gray-400 text-sm">
      Chennai Vaasi Bike Accessories
    </p>
  </div>

</footer>

      </body>
    </html>
  );
}