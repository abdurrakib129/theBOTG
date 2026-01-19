import { useEffect, useState } from 'react';
import { ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when scrolled down more than 400px
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-foreground text-primary-foreground py-6 mt-auto">
        <div className="container text-center">
          <p className="flex items-center justify-center gap-2 text-sm">
            Developed with <Heart size={16} className="text-highlight fill-highlight animate-pulse" /> by{' '}
            <span className="font-semibold">Rakib</span>
          </p>
          <p className="mt-2 text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} Brother On The Globe. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-sky text-primary-foreground shadow-elevated transition-all duration-300 hover:scale-110 md:hidden ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
};

export default Footer;
