import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import LizzyLogo from "../images/lizzylogo.png"

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'team', label: 'Team Overview' },
    { id: 'about', label: 'Who We Are' },
    { id: 'plan', label: '5 Years Plan' },
    { id: 'business', label: 'Business Plan' },
    { id: 'media', label: 'Media' },
    { id: 'sponsor', label: 'Become a Sponsor' },
    { id: 'wishlist', label: 'WishList' },
  ];

  return (
    <nav className="bg-[#102547] shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-3 group"
            >
              <div className="w-14 h-14  rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img
                  src={LizzyLogo}
                  alt="Lightning Blue Lizards Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-white font-bold text-xl hidden sm:block">
                Lightning Blue Lizards
              </span>
            </button>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${currentPage === item.id
                    ? 'bg-[#0fa2cd] text-white'
                    : 'text-white hover:bg-[#0fa2cd]/20'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 hover:bg-[#0fa2cd]/20 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-[#102547] border-t border-[#0fa2cd]/20">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${currentPage === item.id
                    ? 'bg-[#0fa2cd] text-white'
                    : 'text-white hover:bg-[#0fa2cd]/20'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
