import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Student Planner",
  description: "Plan your studies with AI assistance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <header className="bg-blue-700 text-white p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">📘 AI Student Planner</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-gray-200">Home</a>
            <a href="/planner" className="hover:text-gray-200">Planner</a>
            <a href="/about" className="hover:text-gray-200">About</a>
          </nav>
        </header>
        <main className="flex-1 p-6">{children}</main>
        <footer className="bg-gray-900 text-white text-center p-3">
          © 2025 AI Student Planner
        </footer>
      </body>
    </html>
  );
}
