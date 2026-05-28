import React, { useState, useEffect } from 'react';

interface NavigationProps {
  onOpenConsultation: () => void;
}

export default function Navigation({ onOpenConsultation }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navHeight = isScrolled ? 70 : 90;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#060A18]/92 backdrop-blur-xl border-b border-border-subtle py-3.5 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* LOGO */}
        <a 
          href="#" 
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center gap-2 group cursor-pointer"
          id="nav-logo"
        >
          <span className="w-2.5 h-2.5 bg-blue-primary rotate-45 transform transition-transform duration-300 group-hover:rotate-90" />
          <div className="font-heading text-lg tracking-tight select-none">
            <span className="font-extrabold text-white">NextPrime</span>
            <span className="font-medium text-text-blue">WebDesign</span>
          </div>
        </a>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden md:flex items-center gap-10">
          <a 
            href="#work" 
            onClick={(e) => handleLinkClick(e, 'work')}
            className="font-heading text-[15px] font-medium text-text-secondary hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[2px] after:bg-blue-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            Work
          </a>
          <a 
            href="#services" 
            onClick={(e) => handleLinkClick(e, 'services')}
            className="font-heading text-[15px] font-medium text-text-secondary hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[2px] after:bg-blue-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            Services
          </a>
          <a 
            href="#process" 
            onClick={(e) => handleLinkClick(e, 'process')}
            className="font-heading text-[15px] font-medium text-text-secondary hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[2px] after:bg-blue-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            Process
          </a>
          <a 
            href="#faq" 
            onClick={(e) => handleLinkClick(e, 'faq')}
            className="font-heading text-[15px] font-medium text-text-secondary hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[2px] after:bg-blue-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            Contact / FAQ
          </a>
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden md:block">
          <button 
            id="desktop-nav-cta"
            onClick={onOpenConsultation}
            className="px-5 py-2.5 font-heading font-semibold text-sm rounded-md bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary text-white border-none shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            GET STARTED →
          </button>
        </div>

        {/* HAMBURGER BUTTON FOR MOBILE */}
        <button 
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-white hover:text-blue-primary transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE FULL-SCREEN OVERLAY MENU */}
      <div 
        id="mobile-nav-overlay"
        className={`fixed inset-0 top-0 left-0 w-full h-screen bg-[#060A18]/98 backdrop-blur-2xl z-40 flex flex-col justify-center items-center gap-8 transition-all duration-500 md:hidden ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <a 
          href="#work" 
          onClick={(e) => handleLinkClick(e, 'work')}
          className="font-heading text-2xl font-bold text-white hover:text-blue-primary transition-colors"
        >
          Work
        </a>
        <a 
          href="#services" 
          onClick={(e) => handleLinkClick(e, 'services')}
          className="font-heading text-2xl font-bold text-white hover:text-blue-primary transition-colors"
        >
          Services
        </a>
        <a 
          href="#process" 
          onClick={(e) => handleLinkClick(e, 'process')}
          className="font-heading text-2xl font-bold text-white hover:text-blue-primary transition-colors"
        >
          Process
        </a>
        <a 
          href="#faq" 
          onClick={(e) => handleLinkClick(e, 'faq')}
          className="font-heading text-2xl font-bold text-white hover:text-blue-primary transition-colors"
        >
          Contact / FAQ
        </a>
        
        <button 
          id="mobile-nav-overlay-cta"
          onClick={() => {
            setIsMobileMenuOpen(false);
            onOpenConsultation();
          }}
          className="mt-4 px-8 py-4 font-heading font-bold text-base rounded-md bg-gradient-to-r from-blue-primary to-[#0D4ED8] hover:from-blue-bright hover:to-blue-primary text-white shadow-lg transition-transform duration-300 w-[240px] text-center cursor-pointer"
        >
          GET STARTED →
        </button>
      </div>
    </header>
  );
}
