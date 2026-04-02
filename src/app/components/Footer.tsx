import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = {
    Services: ['Corporate', 'Dispute Resolution', 'Employment', 'Real Estate', 'Banking & Finance'],
    Sectors: ['Energy', 'Financial Services', 'Healthcare', 'Technology', 'Retail'],
    About: ['Our Firm', 'Leadership', 'Careers', 'Corporate Responsibility', 'Diversity & Inclusion']
  };

  return (
    <footer className="bg-[var(--navy-blue-dark)] text-white">
      {/* Main Footer Content */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] via-[var(--accent-magenta)] to-[var(--accent-yellow)]"></div>
              <span className="text-2xl font-semibold">Brodies</span>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Leading Scottish law firm providing expert legal advice to businesses and individuals across the UK and internationally.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-[var(--accent-cyan)] flex-shrink-0" />
                <span>15 Atholl Crescent, Edinburgh EH3 8HA</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-[var(--accent-cyan)] flex-shrink-0" />
                <span>+44 (0)131 228 3777</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-[var(--accent-cyan)] flex-shrink-0" />
                <span>enquiries@brodies.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links Columns */}
          {Object.entries(quickLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-[var(--accent-cyan)] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-12 border-t border-white/10">
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold mb-4">Stay Informed</h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for the latest legal insights and firm news.
            </p>
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-cyan)]"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-[var(--accent-cyan)] text-white rounded-full hover:bg-[var(--accent-magenta)] transition-all duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 flex items-center justify-between flex-wrap gap-6">
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--accent-cyan)] transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--accent-cyan)] transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--accent-cyan)] transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© {currentYear} Brodies LLP. All rights reserved.</p>
            <div className="flex flex-wrap gap-6">
              <a href="#" className="hover:text-[var(--accent-cyan)] transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[var(--accent-cyan)] transition-colors duration-200">
                Cookie Policy
              </a>
              <a href="#" className="hover:text-[var(--accent-cyan)] transition-colors duration-200">
                Terms of Use
              </a>
              <a href="#" className="hover:text-[var(--accent-cyan)] transition-colors duration-200">
                Legal Disclaimers
              </a>
              <a href="#" className="hover:text-[var(--accent-cyan)] transition-colors duration-200">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
