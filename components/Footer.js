export default function Footer() {
  return (
    <footer id="hubungi" className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl space-y-8 sm:space-y-12 px-4 sm:px-6 py-8 sm:py-12 lg:px-8">
        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 md:grid-cols-4 animate-fade-in-up">
          <div>
            <h3 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-white">Lorem Ipsum</h3>
            <p className="text-xs sm:text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base font-semibold text-white">Services</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="transition hover:text-white">Service One</a></li>
              <li><a href="#" className="transition hover:text-white">Service Two</a></li>
              <li><a href="#" className="transition hover:text-white">Service Three</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base font-semibold text-white">Company</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="transition hover:text-white">About Us</a></li>
              <li><a href="#" className="transition hover:text-white">News</a></li>
              <li><a href="#" className="transition hover:text-white">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 sm:mb-4 text-sm sm:text-base font-semibold text-white">Contact</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li>📧 hello@loremipsum.com</li>
              <li>📞 +1 234 567 8900</li>
              <li>📍 123 Lorem Street, Ipsum City</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 sm:pt-8 animate-fade-in-up animate-delay-100">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs sm:text-sm text-center sm:text-left">&copy; 2026 Lorem Ipsum. All rights reserved.</p>
            <div className="flex items-center gap-3 sm:gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-lg sm:text-xl transition hover:text-amber-300 hover:scale-125">
                f
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-lg sm:text-xl transition hover:text-amber-300 hover:scale-125">
                𝕏
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-lg sm:text-xl transition hover:text-amber-300 hover:scale-125">
                ▶
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-lg sm:text-xl transition hover:text-amber-300 hover:scale-125">
                📷
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
