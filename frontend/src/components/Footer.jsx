import React from 'react';
import { Link } from 'react-router-dom';
import { MdFlight } from 'react-icons/md';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <MdFlight className="w-8 h-8 text-sky-500 transform -rotate-45" />
              <span className="text-xl font-bold text-white">SkyWings</span>
            </Link>
            <p className="text-sm">
              Your trusted partner for seamless air travel. Book flights with confidence
              and experience world-class service.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-sky-500 transition">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-sky-500 transition">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-sky-500 transition">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-sky-500 transition">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-sky-500 transition">Home</Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-sky-500 transition">Search Flights</Link>
              </li>
              <li>
                <Link to="/my-bookings" className="hover:text-sky-500 transition">My Bookings</Link>
              </li>
              <li>
                <a href="#" className="hover:text-sky-500 transition">Check-in Online</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-sky-500 transition">Help Center</a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-500 transition">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-500 transition">FAQs</a>
              </li>
              <li>
                <a href="#" className="hover:text-sky-500 transition">Flight Status</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>123 Aviation Tower</li>
              <li>Bengaluru, Karnataka 560001</li>
              <li>Phone: +91 80 1234 5678</li>
              <li>Email: support@skywings.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} SkyWings Airlines. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <a href="#" className="hover:text-sky-500 transition">Privacy Policy</a>
            <a href="#" className="hover:text-sky-500 transition">Terms of Service</a>
            <a href="#" className="hover:text-sky-500 transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
