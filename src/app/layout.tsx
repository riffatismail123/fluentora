import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Fluentora | Learn & Speak English Fluently",
  description: "Premium English learning platform in Rawalpindi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">

        {/* Navbar */}
        <nav className="bg-linear-to-r from-gray-900 via-black to-gray-900 text-white px-8 py-4 flex justify-between items-center border-b border-amber-500/20 shadow-[0_0_30px_rgba(255,200,0,0.1)]">
          
          {/* Left: Star Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-60 animate-pulse"></div>
              <div className="relative text-4xl animate-[spin_8s_linear_infinite] hover:animate-[spin_2s_linear_infinite] transition-all">
                🌟
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-linear-to-r from-amber-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                Fluentora
              </h1>
              <p className="text-[15px] text-gray-400 -mt-1">language institute</p>
            </div>
          </div>

          {/* Center: Navigation */}
          <div className="flex items-center gap-8">
            {[
              { name: "Home", path: "/" },
              { name: "Courses", path: "/products" },
              { name: "About", path: "/about" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="relative group"
              >
                <span className="text-gray-300 hover:text-amber-400 transition-colors duration-300 font-medium">
                  {item.name}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Right: Riffat Ismail with stylish design */}
          <div className="relative group/name">
            {/* Background glow effect on hover */}
            <div className="absolute -inset-2 bg-linear-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-xl opacity-0 group-hover/name:opacity-100 transition-opacity duration-700"></div>
            
            {/* Main name container */}
            <div className="relative flex items-center gap-2 bg-linear-to-r from-amber-500/10 to-orange-500/10 px-5 py-2 rounded-full border border-amber-500/30">
              
              {/* Decorative element */}
              <span className="text-amber-400 text-sm">✨</span>
              
              {/* "by" text */}
              <span className="text-gray-400 text-sm font-light">by</span>
              
              {/* Riffat Ismail with blinking effect */}
              <span className="relative">
                <span className="
                  text-base font-bold
                  bg-linear-to-r from-amber-300 via-amber-400 to-orange-400
                  bg-clip-text text-transparent
                  relative
                  inline-block
                  animate-[glow_2s_ease-in-out_infinite]
                ">
                  Riffat Ismail
                </span>
                
                {/* Animated dots */}
                <span className="absolute -right-6 top-1/2 -translate-y-1/2 flex gap-1">
                  <span className="w-1 h-1 bg-amber-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1 h-1 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"></span>
                </span>
              </span>
            </div>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer className="bg-linear-to-r from-gray-900 via-black to-gray-900 text-white text-center p-6 mt-10 border-t border-amber-500/20">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-400">
              © 2026 Fluentora | 
              <span className="bg-linear-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent font-semibold ml-1">
                Speak English Confidently
              </span>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Crafted with ✨ by Riffat Ismail
            </p>
          </div>
        </footer>

        {/* Add keyframes for glow animation */}
        <style>{`
          @keyframes glow {
            0%, 100% {
              text-shadow: 0 0 10px rgba(255, 200, 0, 0.3);
              opacity: 1;
            }
            25% {
              text-shadow: 0 0 25px rgba(255, 200, 0, 0.7);
              opacity: 0.9;
            }
            50% {
              text-shadow: 0 0 35px rgba(255, 200, 0, 1);
              opacity: 1;
            }
            75% {
              text-shadow: 0 0 25px rgba(255, 200, 0, 0.7);
              opacity: 0.9;
            }
          }
        `}</style>

      </body>
    </html>
  );
}