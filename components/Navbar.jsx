'use client';
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.webp";
import {FaUser, FaSignInAlt, FaSignOutAlt, FaBuilding, FaBars, FaTimes} from "react-icons/fa";
import destroySession from "@/app/actions/destroySession";
import { toast } from "react-toastify";
import { useAuth } from "@/context/authContext";
import AnimatedLoader from "./AnimatedLoader";
import { useState } from "react";

const Navbar = () => {
  const router = useRouter();
  const { isAuthenticated, setIsAuthenticated, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    const { success, error } = await destroySession();
    if (success) {
      setIsAuthenticated(false);
      router.push('/login');
    } else {
      toast.error(error);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };


  if (loading) {
    // Skeleton navbar (gray bars, shimmer effect)
    return (
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-soft animate-pulse">
        <nav className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 bg-gray-200 rounded-md" />
              <div className="hidden md:block">
                <div className="h-6 w-32 bg-gray-200 rounded mb-2" />
                <div className="h-4 w-40 bg-gray-100 rounded" />
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="h-8 w-20 bg-gray-200 rounded" />
              <div className="h-8 w-20 bg-gray-200 rounded" />
              <div className="h-8 w-20 bg-gray-200 rounded" />
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-8 w-20 bg-gray-200 rounded" />
              <div className="h-8 w-20 bg-gray-200 rounded" />
              <div className="h-8 w-8 bg-gray-200 rounded-full" />
            </div>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-soft">
      <nav className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="group">
              <div className="relative">
                <Image 
                  className="h-12 w-12 transition-transform duration-300 group-hover:scale-110 rounded-md" 
                  src={logo} 
                  alt="BookMyRoom" 
                  priority={true}
                />
              </div>
            </Link>
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold gradient-text">BookMyRoom</h1>
              <p className="text-sm text-gray-600">Find your perfect meeting space</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {isAuthenticated && (
              <>
                <Link
                  href="/"
                  className="relative px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 rounded-xl transition-all duration-300 hover:bg-primary-50 group"
                >
                  <span className="relative z-10">Rooms</span>
                  <div className="absolute inset-0 bg-primary-100 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
                </Link>
                <Link
                  href="/bookings"
                  className="relative px-4 py-2 text-sm font-medium text-gray-700 hover:text-secondary-600 rounded-xl transition-all duration-300 hover:bg-secondary-50 group"
                >
                  <span className="relative z-10">Bookings</span>
                  <div className="absolute inset-0 bg-secondary-100 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
                </Link>
                <Link
                  href="/rooms/add"
                  className="relative px-4 py-2 text-sm font-medium text-gray-700 hover:text-accent-600 rounded-xl transition-all duration-300 hover:bg-accent-50 group"
                >
                  <span className="relative z-10">Add Room</span>
                  <div className="absolute inset-0 bg-accent-100 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
                </Link>
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Logged Out Actions */}
            {!isAuthenticated && (
              <>
                <Link
                  href="/login"
                  className="btn-outline text-sm px-4 py-2"
                >
                  <FaSignInAlt className="inline mr-2" />
                  Login
                </Link>
                <Link
                  href="/register"
                  className="btn-primary text-sm px-4 py-2"
                >
                  <FaUser className="inline mr-2" />
                  Register
                </Link>
              </>
            )}

            {/* Logged In Actions */}
            {isAuthenticated && (
              <>
                <Link 
                  href="/rooms/my"
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-primary-600 transition-colors duration-300"
                >
                  <FaBuilding className="text-lg" />
                  <span className="hidden sm:inline">My Rooms</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-error-600 transition-colors duration-300"
                >
                  <FaSignOutAlt className="text-lg" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors duration-300"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="h-6 w-6 text-gray-600" />
              ) : (
                <FaBars className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 visible' 
            : 'max-h-0 opacity-0 invisible'
        }`}>
          <div className="space-y-2 pb-4 pt-2 border-t border-gray-200/50">
            <Link
              href="/"
              className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Rooms
            </Link>
            
            {isAuthenticated && (
              <>
                <Link
                  href="/bookings"
                  className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-secondary-600 hover:bg-secondary-50 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Bookings
                </Link>
                <Link
                  href="/rooms/add"
                  className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-accent-600 hover:bg-accent-50 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Add Room
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;