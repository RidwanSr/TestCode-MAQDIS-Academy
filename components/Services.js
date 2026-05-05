export default function Services() {
  const programs = [
    {
      icon: '🎨',
      title: 'Lorem Ipsum One',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      icon: '🚀',
      title: 'Lorem Ipsum Two',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    },
    {
      icon: '💡',
      title: 'Lorem Ipsum Three',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    },
    {
      icon: '🎯',
      title: 'Lorem Ipsum Four',
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est.',
    },
    {
      icon: '🔥',
      title: 'Lorem Ipsum Five',
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    },
    {
      icon: '⭐',
      title: 'Lorem Ipsum Six',
      description: 'Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    },
  ];

  const delays = ['animate-delay-100', 'animate-delay-200', 'animate-delay-300', 'animate-delay-400', 'animate-delay-500', 'animate-delay-600'];

  return (
    <section id="program" className="space-y-6 sm:space-y-12">
      <div className="text-center animate-fade-in-up">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Our Services</h2>
        <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-400">Lorem ipsum dolor sit amet consectetur adipiscing elit</p>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program, index) => (
          <div
            key={index}
            className={`group rounded-xl sm:rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-6 transition hover:border-amber-500/50 hover:bg-slate-900/80 hover:scale-105 animate-fade-in-up ${delays[index]}`}
          >
            <div className="mb-3 sm:mb-4 text-3xl sm:text-4xl group-hover:scale-125 transition">{program.icon}</div>
            <h3 className="mb-2 text-base sm:text-lg font-semibold text-white">{program.title}</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{program.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
