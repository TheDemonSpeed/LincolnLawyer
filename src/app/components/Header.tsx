import { useState, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      name: 'Services',
      items: ['Corporate', 'Dispute Resolution', 'Employment', 'Real Estate', 'Banking & Finance']
    },
    {
      name: 'Sectors',
      items: ['Energy', 'Financial Services', 'Healthcare', 'Technology', 'Retail']
    },
    {
      name: 'Insights',
      items: ['Articles', 'Podcasts', 'Webinars', 'News', 'Case Studies']
    },
    {
      name: 'People',
      items: ['Partners', 'Associates', 'Leadership Team', 'Join Us']
    },
    { name: 'About', items: [] }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <img 
                src="/assets/brodies-logo.svg" 
                alt="Brodies LLP" 
                className="h-10 w-auto"
                onError={(e) => {
                  // Fallback if image doesn't exist
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="flex items-center gap-2"><div class="w-8 h-8 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-magenta)] to-[var(--accent-yellow)]"></div><span class="text-xl font-semibold" style="color: var(--navy-blue)">Brodies</span></div>';
                  }
                }}
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((menu) => (
              <div 
                key={menu.name}
                className="relative"
                onMouseEnter={() => menu.items.length > 0 && setHoveredMenu(menu.name)}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                <button 
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isScrolled ? 'text-[var(--navy-blue)] hover:text-[var(--accent-cyan)]' : 'text-white hover:text-[var(--accent-cyan)]'
                  }`}
                >
                  {menu.name}
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {hoveredMenu === menu.name && menu.items.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-lg shadow-xl p-6"
                    >
                      <div className="grid gap-2">
                        {menu.items.map((item) => (
                          <a
                            key={item}
                            href="#"
                            className="text-sm text-[var(--navy-blue)] hover:text-[var(--accent-cyan)] transition-colors duration-200 py-2"
                          >
                            {item}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <button 
              className={`p-2 transition-colors duration-200 ${
                isScrolled ? 'text-[var(--navy-blue)] hover:text-[var(--accent-cyan)]' : 'text-white hover:text-[var(--accent-cyan)]'
              }`}
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <a 
              href="#contact"
              className="hidden lg:block px-6 py-2 bg-[var(--accent-cyan)] text-white rounded-full hover:bg-[var(--accent-magenta)] transition-all duration-300"
            >
              Contact Us
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              className={`lg:hidden p-2 ${
                isScrolled ? 'text-[var(--navy-blue)]' : 'text-white'
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="max-w-[1400px] mx-auto px-6 py-6 space-y-4">
              {menuItems.map((menu) => (
                <div key={menu.name}>
                  <button className="text-[var(--navy-blue)] font-medium w-full text-left py-2">
                    {menu.name}
                  </button>
                  {menu.items.length > 0 && (
                    <div className="ml-4 mt-2 space-y-2">
                      {menu.items.map((item) => (
                        <a
                          key={item}
                          href="#"
                          className="block text-sm text-gray-600 hover:text-[var(--accent-cyan)] py-1"
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a 
                href="#contact"
                className="block px-6 py-3 bg-[var(--accent-cyan)] text-white rounded-full text-center hover:bg-[var(--accent-magenta)] transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
