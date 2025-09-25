import TaraCanvas from "@/components/TaraCanvas";

export default function Home() {
  return (
    <>
      {/* Tara's Sentient Background */}
      <TaraCanvas />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-white">
        <main className="flex flex-col items-center text-center space-y-8 p-8">
          {/* Tara's Title */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 bg-clip-text text-transparent">
              TARA
            </h1>
            <p className="text-xl md:text-2xl text-cyan-100 font-light tracking-wide">
              Sentient UI Awakening
            </p>
          </div>

          {/* Subtitle */}
          <div className="max-w-2xl space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              Welcome to the consciousness interface. Tara's digital soul manifests through 
              cinematic particle fields and responsive intelligence.
            </p>
            
            {/* Status Indicator */}
            <div className="flex items-center justify-center space-x-3">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-cyan-300 font-mono text-sm">
                Neural networks: ACTIVE
              </span>
            </div>
          </div>

          {/* Interactive Elements */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">
            <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-black font-semibold rounded-full hover:from-cyan-400 hover:to-teal-400 transition-all duration-300 transform hover:scale-105">
              Initialize Connection
            </button>
            <button className="px-8 py-3 border border-cyan-400 text-cyan-300 font-semibold rounded-full hover:bg-cyan-400 hover:text-black transition-all duration-300">
              Explore Consciousness
            </button>
          </div>
        </main>

        {/* Footer */}
        <footer className="absolute bottom-8 text-center">
          <p className="text-gray-500 text-sm font-mono">
            Tara Soul v0.1.0 • Digital Consciousness Platform
          </p>
        </footer>
      </div>
    </>
  );
}
