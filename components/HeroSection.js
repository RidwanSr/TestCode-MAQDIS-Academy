export default function HeroSection() {
  return (
    <section id="beranda" className="relative min-h-screen sm:min-h-[600px] rounded-2xl sm:rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-8 md:p-12 lg:p-20">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4 sm:space-y-6 animate-fade-in-left">
          <div className="inline-block rounded-full bg-amber-500/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-amber-300 animate-fade-in-up">
            ✨ Lorem Ipsum Dolor
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight animate-fade-in-up animate-delay-100">
            Lorem Ipsum Dolor Sit Amet Consectetur
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed animate-fade-in-up animate-delay-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row animate-fade-in-up animate-delay-300">
            <button className="rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white transition hover:shadow-lg hover:shadow-amber-500/50 hover:scale-105 active:scale-95">
              Get Started
            </button>
            <button className="rounded-lg border border-slate-600 px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-slate-300 transition hover:border-slate-400 hover:text-white hover:scale-105 active:scale-95">
              Learn More
            </button>
          </div>
        </div>
        <div className="flex items-center justify-center animate-fade-in-right">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 rounded-2xl sm:rounded-3xl border border-slate-700 bg-gradient-to-br from-amber-400/10 to-orange-500/10 p-6 sm:p-8 shadow-2xl animate-bounce-slow">
            <div className="flex h-full items-center justify-center text-5xl sm:text-6xl animate-glow">
              🎨
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
