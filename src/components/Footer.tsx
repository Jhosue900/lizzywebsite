import { Mail, Phone, MapPin } from 'lucide-react';
import LizzyLogo from '../images/lizzylogo.png'

export default function Footer() {
  return (
    <footer className="bg-[#102547] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <img
                  src={LizzyLogo}
                  alt="Lightning Blue Lizards Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold">Lightning Blue Lizards</span>
            </div>
            <p className="text-[#b3b2b2] leading-relaxed">
              Building the future through innovation, teamwork, and excellence in robotics.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-[#b3b2b2]">
                <Mail size={18} className="text-[#0fa2cd]" />
                <span>contact@roboticsteam.com</span>
              </div>
              <div className="flex items-center space-x-3 text-[#b3b2b2]">
                <Phone size={18} className="text-[#0fa2cd]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-[#b3b2b2]">
                <MapPin size={18} className="text-[#0fa2cd]" />
                <span>Envigado, Antioquia, Colombia</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="#" className="block text-[#b3b2b2] hover:text-[#0fa2cd] transition-colors">
                Join Our Team
              </a>
              <a href="#" className="block text-[#b3b2b2] hover:text-[#0fa2cd] transition-colors">
                Latest News
              </a>
              <a href="#" className="block text-[#b3b2b2] hover:text-[#0fa2cd] transition-colors">
                Competition Results
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#0fa2cd]/20 pt-6 text-center text-[#b3b2b2] text-sm">
          <p>&copy; {new Date().getFullYear()} Lightning Blue Lizards. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
