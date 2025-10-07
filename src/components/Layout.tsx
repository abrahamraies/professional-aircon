import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-blue-600">
              Cool Air Pro
            </div>

            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                About Us
              </a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                What We Do
              </a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Contact Us
              </a>
            </div>

            <button
              onClick={toggleMenu}
              className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
              <a
                href="#home"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={toggleMenu}
              >
                About Us
              </a>
              <a
                href="#services"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={toggleMenu}
              >
                What We Do
              </a>
              <a
                href="#contact"
                className="block text-gray-700 hover:text-blue-600 transition-colors font-medium"
                onClick={toggleMenu}
              >
                Contact Us
              </a>
            </div>
          )}
        </nav>
      </header>

      <main className="flex-grow">{children}</main>

      <a
        href="tel:+1234567890"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50"
        aria-label="Call us"
      >
        <Phone size={24} />
      </a>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Cool Air Pro</h3>
              <p className="text-gray-400">
                Professional AC installation, repair, and maintenance services you can trust.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <p className="text-gray-400">Phone: (123) 456-7890</p>
              <p className="text-gray-400">Email: info@coolairpro.com</p>
              <p className="text-gray-400">123 Main St, Your City, ST 12345</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="https://facebook.com" className="text-gray-400 hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="https://instagram.com" className="text-gray-400 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors">
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400">
            <p>&copy; 2025 Cool Air Pro. All rights reserved.</p>
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
