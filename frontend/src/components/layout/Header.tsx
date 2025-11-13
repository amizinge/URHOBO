'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-urhobo-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">UR</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Urhobo Registry</h1>
              <p className="text-xs text-gray-500">Digital Ancestral Records</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-urhobo-600 transition-colors">
              Home
            </Link>
            <Link href="/archive" className="text-gray-700 hover:text-urhobo-600 transition-colors">
              Cultural Archive
            </Link>
            <Link href="/hall-of-fame" className="text-gray-700 hover:text-urhobo-600 transition-colors">
              Hall of Fame
            </Link>
            <Link href="/map" className="text-gray-700 hover:text-urhobo-600 transition-colors">
              Community Map
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 text-gray-700 hover:text-urhobo-600 transition-colors"
                >
                  <FaUser />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={() => logout()}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-urhobo-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="btn btn-urhobo"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-urhobo-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-urhobo-600 transition-colors">
                Home
              </Link>
              <Link href="/archive" className="text-gray-700 hover:text-urhobo-600 transition-colors">
                Cultural Archive
              </Link>
              <Link href="/hall-of-fame" className="text-gray-700 hover:text-urhobo-600 transition-colors">
                Hall of Fame
              </Link>
              <Link href="/map" className="text-gray-700 hover:text-urhobo-600 transition-colors">
                Community Map
              </Link>
              
              {user ? (
                <div className="flex flex-col space-y-4 pt-4 border-t border-gray-200">
                  <Link
                    href="/dashboard"
                    className="flex items-center space-x-2 text-gray-700 hover:text-urhobo-600 transition-colors"
                  >
                    <FaUser />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={() => logout()}
                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition-colors"
                  >
                    <FaSignOutAlt />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-4 pt-4 border-t border-gray-200">
                  <Link
                    href="/login"
                    className="text-gray-700 hover:text-urhobo-600 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="btn btn-urhobo text-center"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}