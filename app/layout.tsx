export const metadata = {
  title: "NovaTech Solutions",
  description: "Your trusted IT partner",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <header className="bg-blue-700 text-white p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">NovaTech</h1>
            <ul className="flex gap-4">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/about" className="hover:underline">About</a></li>
              <li><a href="/products" className="hover:underline">Products</a></li>
              <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="bg-blue-700 text-white text-center py-4 mt-10">
          <p>© 2025 NovaTech Solutions. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
