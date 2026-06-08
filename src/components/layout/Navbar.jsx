import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Navbar */}
        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={closeMenu}>
            <h1 className="text-3xl font-extrabold">
              Nextep
              <span className="text-blue-600">.</span>
              <span className="text-gray-500">
                world
              </span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8 font-medium">

            <Link to="/" className="hover:text-blue-600 transition">
              Home
            </Link>

            <Link
              to="/trending"
              className="hover:text-blue-600 transition"
            >
              Trending
            </Link>

            <Link
              to="/category/technology"
              className="hover:text-blue-600 transition"
            >
              Technology
            </Link>

            <Link
              to="/category/business"
              className="hover:text-blue-600 transition"
            >
              Business
            </Link>

            <Link
              to="/category/finance"
              className="hover:text-blue-600 transition"
            >
              Finance
            </Link>

            <Link
              to="/category/future"
              className="hover:text-blue-600 transition"
            >
              Future
            </Link>

            <Link
              to="/category/sports"
              className="hover:text-blue-600 transition"
            >
              Sports
            </Link>

            <Link
              to="/category/entertainment"
              className="hover:text-blue-600 transition"
            >
              Entertainment
            </Link>

            <Link
              to="/about"
              className="hover:text-blue-600 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="hover:text-blue-600 transition"
            >
              Contact
            </Link>

          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-5">

            <Link
              to="/search"
              className="hover:text-blue-600 transition"
            >
              <FaSearch size={18} />
            </Link>

            <button
              className="lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <FaTimes size={22} />
              ) : (
                <FaBars size={22} />
              )}
            </button>

          </div>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col gap-4 font-medium">

              <Link to="/" onClick={closeMenu}>
                Home
              </Link>

              <Link to="/trending" onClick={closeMenu}>
                Trending
              </Link>

              <Link
                to="/category/technology"
                onClick={closeMenu}
              >
                Technology
              </Link>

              <Link
                to="/category/business"
                onClick={closeMenu}
              >
                Business
              </Link>

              <Link
                to="/category/finance"
                onClick={closeMenu}
              >
                Finance
              </Link>

              <Link
                to="/category/future"
                onClick={closeMenu}
              >
                Future
              </Link>

              <Link
                to="/category/sports"
                onClick={closeMenu}
              >
                Sports
              </Link>

              <Link
                to="/category/entertainment"
                onClick={closeMenu}
              >
                Entertainment
              </Link>

              <Link to="/about" onClick={closeMenu}>
                About
              </Link>

              <Link to="/contact" onClick={closeMenu}>
                Contact
              </Link>

              <Link to="/search" onClick={closeMenu}>
                Search
              </Link>

            </nav>
          </div>
        )}

      </div>
    </header>
  );
}