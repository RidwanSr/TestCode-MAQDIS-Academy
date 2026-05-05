export default function Team() {
  const asatidz = [
    {
      name: 'Lorem Ipsum A',
      role: 'Chief Executive Officer',
      icon: '👨‍💼',
    },
    {
      name: 'Lorem Ipsum B',
      role: 'Senior Manager',
      icon: '👩‍💼',
    },
    {
      name: 'Lorem Ipsum C',
      role: 'Lead Developer',
      icon: '👨‍💻',
    },
    {
      name: 'Lorem Ipsum D',
      role: 'Designer',
      icon: '👩‍🎨',
    },
    {
      name: 'Lorem Ipsum E',
      role: 'Product Manager',
      icon: '👨‍💼',
    },
    {
      name: 'Lorem Ipsum F',
      role: 'Technical Lead',
      icon: '👩‍💻',
    },
  ];

  const delays = ['animate-delay-100', 'animate-delay-200', 'animate-delay-300', 'animate-delay-400', 'animate-delay-500', 'animate-delay-600'];

  return (
    <section id="asatidz" className="space-y-6 sm:space-y-12">
      <div className="text-center animate-fade-in-up">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Our Team</h2>
        <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-400">Lorem ipsum dolor sit amet consectetur adipiscing</p>
      </div>

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {asatidz.map((member, index) => (
          <div
            key={index}
            className={`rounded-xl sm:rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-6 text-center transition hover:border-amber-500/50 hover:bg-slate-900/80 hover:scale-105 animate-fade-in-up ${delays[index]}`}
          >
            <div className="mb-3 sm:mb-4 text-4xl sm:text-5xl transition hover:scale-125">{member.icon}</div>
            <h3 className="text-base sm:text-lg font-semibold text-white">{member.name}</h3>
            <p className="mt-2 text-xs sm:text-sm text-amber-300">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
