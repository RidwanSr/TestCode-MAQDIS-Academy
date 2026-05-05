export default function About() {
  return (
    <section id="tentang" className="space-y-6 sm:space-y-8 rounded-2xl sm:rounded-3xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 md:p-12">
      <div className="text-center animate-fade-in-up">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">About Lorem Ipsum</h2>
        <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-400">Consectetur adipiscing elit sed do eiusmod</p>
      </div>
      
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
        <div className="space-y-4 animate-fade-in-left animate-delay-100">
          <h3 className="text-lg sm:text-xl font-semibold text-white">Our Mission</h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.
          </p>
        </div>
        <div className="space-y-4 animate-fade-in-right animate-delay-100">
          <h3 className="text-lg sm:text-xl font-semibold text-white">Our Vision</h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-3 pt-4 sm:pt-8">
        <div className="rounded-xl sm:rounded-2xl bg-slate-800/50 p-4 sm:p-6 text-center animate-fade-in-up animate-delay-200 hover:scale-105 transition">
          <div className="text-3xl sm:text-4xl font-bold text-amber-400">999+</div>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">Clients</p>
        </div>
        <div className="rounded-xl sm:rounded-2xl bg-slate-800/50 p-4 sm:p-6 text-center animate-fade-in-up animate-delay-300 hover:scale-105 transition">
          <div className="text-3xl sm:text-4xl font-bold text-amber-400">50+</div>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">Years</p>
        </div>
        <div className="rounded-xl sm:rounded-2xl bg-slate-800/50 p-4 sm:p-6 text-center animate-fade-in-up animate-delay-400 hover:scale-105 transition">
          <div className="text-3xl sm:text-4xl font-bold text-amber-400">1000+</div>
          <p className="mt-2 text-xs sm:text-sm text-slate-300">Projects</p>
        </div>
      </div>
    </section>
  );
}
