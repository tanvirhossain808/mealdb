'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { removeUser } from '@/store/users';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    dispatch(removeUser());
    setIsMenuOpen(false);
    router.push('/');
  };

  return (
    <nav className="bg-gradient-to-r from-orange-500 to-red-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl">🍽️</span>
              <span className="text-white font-bold text-xl">MealDB</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link
              href="/"
              className="text-white hover:text-orange-100 transition-colors duration-200 font-medium"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="text-white hover:text-orange-100 transition-colors duration-200 font-medium"
            >
              Categories
            </Link>
            <Link
              href="/search"
              className="text-white hover:text-orange-100 transition-colors duration-200 font-medium"
            >
              Search
            </Link>
            <Link
              href="/random"
              className="text-white hover:text-orange-100 transition-colors duration-200 font-medium"
            >
              Random Meal
            </Link>
            <Link
              href="/favorites"
              className="text-white hover:text-orange-100 transition-colors duration-200 font-medium"
            >
              Favorites
            </Link>
            
            {/* Auth Buttons - Desktop */}
            <div className="flex items-center space-x-3 ml-4">
              {isLoggedIn ? (
                <>
                  <span className="text-white font-medium">
                    Hi, {user?.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-white text-orange-500 rounded-md hover:bg-orange-100 transition-all duration-200 font-medium shadow-md"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-white border border-white rounded-md hover:bg-white hover:text-orange-500 transition-all duration-200 font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-4 py-2 bg-white text-orange-500 rounded-md hover:bg-orange-100 transition-all duration-200 font-medium shadow-md"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-orange-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-orange-500 rounded-md p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-orange-600">
          <Link
            href="/"
            className="block px-3 py-2 rounded-md text-white hover:bg-orange-700 transition-colors duration-200 font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/categories"
            className="block px-3 py-2 rounded-md text-white hover:bg-orange-700 transition-colors duration-200 font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Categories
          </Link>
          <Link
            href="/search"
            className="block px-3 py-2 rounded-md text-white hover:bg-orange-700 transition-colors duration-200 font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Search
          </Link>
          <Link
            href="/random"
            className="block px-3 py-2 rounded-md text-white hover:bg-orange-700 transition-colors duration-200 font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Random Meal
          </Link>
          <Link
            href="/favorites"
            className="block px-3 py-2 rounded-md text-white hover:bg-orange-700 transition-colors duration-200 font-medium"
            onClick={() => setIsMenuOpen(false)}
          >
            Favorites
          </Link>
          
          {/* Auth Buttons - Mobile */}
          <div className="pt-4 pb-2 px-3 space-y-2 border-t border-orange-500">
            {isLoggedIn ? (
              <>
                <div className="text-white font-medium text-center mb-2">
                  Hi, {user?.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full px-4 py-2 text-center bg-white text-orange-500 rounded-md hover:bg-orange-100 transition-all duration-200 font-medium shadow-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block w-full px-4 py-2 text-center text-white border border-white rounded-md hover:bg-white hover:text-orange-500 transition-all duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="block w-full px-4 py-2 text-center bg-white text-orange-500 rounded-md hover:bg-orange-100 transition-all duration-200 font-medium shadow-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
