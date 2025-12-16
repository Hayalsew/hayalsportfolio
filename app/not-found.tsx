import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl sm:text-8xl font-bold text-white mb-4 font-poppins">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4 font-poppins">
          Page Not Found
        </h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg hover:bg-white/90 transition-all font-medium"
        >
          <Home size={20} />
          Go Home
        </Link>
      </div>
    </main>
  );
}

