'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Logo from '../ui/Logo';
import { usePathname } from 'next/navigation';
import { MenuIcon, MoonIcon, SunIcon, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useDarkMode } from '@/hooks/ThemeProvider';
import { PAGE_LINKS } from '@/utils/constants';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();
  const currentPage = pathname.split('/')[1] || '/';

  const { isDarkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-gray-950/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800' : 'bg-transparent'}`}
      >
        <nav className="container h-16 flex items-center justify-between">
          <Link href="/" className="text-gray-900 dark:text-gray-100">
            <Logo />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {PAGE_LINKS.map(({ label, page }) => (
              <Link
                key={page}
                href={page}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 cursor-pointer ${
                  currentPage === page
                    ? 'text-primary dark:text-primary-500 bg-gray-100 dark:bg-gray-800'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right Control */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-150 cursor-pointer"
            >
              {isDarkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>

            <Button
              variant="primary"
              size="sm"
              to="/contact"
              className="hidden md:inline-flex"
            >
              Contact
            </Button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-30 md:hidden transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-white dark:bg-gray-950 shadow-xl flex flex-col pt-20 px-6 pb-8 transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-1 flex-1">
            {PAGE_LINKS.map(({ label, page }) => (
              <Link
                key={page}
                href={page}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 text-left text-base font-medium rounded-lg transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'text-primary bg-primary-light dark:bg-primary/10'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
          <Button
            variant="primary"
            size="md"
            to="/contact"
            className="w-full mt-4"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
