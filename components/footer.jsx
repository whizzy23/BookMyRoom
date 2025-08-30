import Link from "next/link";
import { FaHeart, FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-8">
      <div className="container-max px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold gradient-text mb-4">BookMyRoom</h3>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Find and book the perfect meeting space for your next collaboration. 
              From intimate huddle rooms to large conference halls, we've got you covered.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:scale-110">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center hover:from-secondary-600 hover:to-secondary-700 transition-all duration-300 transform hover:scale-110">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center hover:from-accent-600 hover:to-accent-700 transition-all duration-300 transform hover:scale-110">
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  Browse Rooms
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link href="/rooms/add" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  Add Room
                </Link>
              </li>
              <li>
                <Link href="" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-300">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 BookMyRoom. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center space-x-1 mt-2 md:mt-0">
              <span>Made with</span>
              <FaHeart className="w-4 h-4 text-error-500 animate-pulse" />
              <span>for better collaboration</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;