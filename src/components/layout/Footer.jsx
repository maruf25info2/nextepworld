import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold">
              Nextep
              <span className="text-blue-500">.</span>
              world
            </h2>

            <p className="text-gray-400 mt-4">
              Discover Tomorrow, Today.
              Covering technology, business,
              finance, sports and innovation.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Categories
            </h3>

            <div className="flex flex-col gap-3">
              <Link to="/category/technology">
                Technology
              </Link>

              <Link to="/category/business">
                Business
              </Link>

              <Link to="/category/finance">
                Finance
              </Link>

              <Link to="/category/sports">
                Sports
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              <Link to="/">Home</Link>
              <Link to="/trending">
                Trending
              </Link>
              <Link to="/search">
                Search
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-xl">
              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaYoutube />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-gray-400">
          © 2026 Nextep.world. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}