import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              className={`font-serif text-2xl font-semibold transition-colors ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
            >
              {siteContent.header.logo}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {siteContent.header.nav.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm uppercase tracking-wide font-medium transition-colors hover:text-primary ${
                    isScrolled ? 'text-text' : 'text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Phone CTA */}
            <div className="flex items-center gap-4">
              <a
                href={`tel:${siteContent.header.cta}`}
                className="hidden sm:flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:bg-primary/90 transition-all font-medium"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{siteContent.header.cta}</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden transition-colors ${
                  isScrolled ? 'text-text' : 'text-white'
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-text md:hidden">
          <div className="flex flex-col items-center justify-center min-h-screen p-8">
            <nav className="flex flex-col items-center gap-8">
              {siteContent.header.nav.map((link, index) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white text-3xl font-serif hover:text-accent transition-colors"
                  style={{
                    animation: `fadeIn 0.3s ease-out ${index * 0.1}s both`,
                  }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`tel:${siteContent.header.cta}`}
                className="flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full shadow-md mt-8 text-xl"
                style={{
                  animation: `fadeIn 0.3s ease-out ${
                    siteContent.header.nav.length * 0.1
                  }s both`,
                }}
              >
                <Phone className="w-5 h-5" />
                {siteContent.header.cta}
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
