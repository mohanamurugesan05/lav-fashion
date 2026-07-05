export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          <div className="flex items-start gap-5">
            <img src="/images/logo.jpeg" alt="Lavyné Fashion" className="w-16 h-16 rounded-full object-cover ring-1 ring-white/10 shadow-sm" />

            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Lavyné Fashion</h3>
              <p className="mt-1 text-sm text-gray-300">Customized & Casual Wear for Women</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-start gap-10">
            <div>
              <h4 className="text-base md:text-lg font-semibold text-white mb-3">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">Home</a>
                </li>
                <li>
                  <a href="#about" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">About</a>
                </li>
                <li>
                  <a href="#collections" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">Collections</a>
                </li>
                <li>
                  <a href="#contact" className="text-gray-300 hover:text-amber-400 transition-colors duration-200">Contact</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base md:text-lg font-semibold text-white mb-3">Connect</h4>

              <div className="flex items-center gap-4">
                <a href="https://wa.me/916380194250" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-amber-400 transition transform duration-200 hover:scale-110 p-2.5 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M20.52 3.48A11.91 11.91 0 0012 0C5.37 0 .1 4.79.1 11.02c0 1.94.5 3.83 1.47 5.5L0 24l7.82-2.03A11.95 11.95 0 0012 22c6.63 0 11.9-4.79 11.9-11.02 0-3.01-1.18-5.84-3.38-7.5zM12 20a9.84 9.84 0 01-5.27-1.46l-.38-.23-4.66 1.21 1.25-4.5-.25-.4A9.84 9.84 0 1121.83 12 9.84 9.84 0 0112 20z" />
                    <path d="M17.3 14.3c-.3-.15-1.76-.87-2.03-.96-.27-.1-.47-.15-.67.15s-.77.96-.95 1.16c-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.33.45-.5.15-.17.2-.28.3-.46.1-.18.05-.33-.02-.46-.08-.13-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5-.17 0-.37 0-.57 0-.2 0-.52.07-.79.35-.27.28-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.32 5.14 4.66 1.41.6 2.26.82 3.04.73.93-.11 2.85-1.16 3.25-2.29.4-1.12.4-2.08.28-2.29-.12-.2-.43-.33-.76-.49z" fill="#fff" />
                  </svg>
                </a>

                <a href="https://www.instagram.com/the_lavyne/" target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-pink-400 transition transform duration-200 hover:scale-110 p-2.5 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10z" />
                    <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zM18.5 6a1 1 0 100 2 1 1 0 000-2z" fill="#fff" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-400">© 2025 Lavyné Fashion. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
