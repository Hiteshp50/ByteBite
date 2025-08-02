import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiMail, FiMapPin, FiPhone, FiClock } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-red-500">ByteBite</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Crafting delicious pizzas with the finest ingredients. Your satisfaction is our priority.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <FiInstagram size={20} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <FiFacebook size={20} />
              </a>
              <a 
                href="mailto:info@pizzadash.com" 
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-red-500">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-red-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-red-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-red-500 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-red-500">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FiMapPin className="text-red-500" size={16} />
                <span className="text-gray-300 text-sm">Balkumari, Lalitpur</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="text-red-500" size={16} />
                <span className="text-gray-300 text-sm">9861613639</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="text-red-500" size={16} />
                <span className="text-gray-300 text-sm">info@ByteBite.com</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-red-500">Opening Hours</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <FiClock className="text-red-500" size={16} />
                <div className="text-gray-300 text-sm">
                  <div>Monday - Friday: 7:00 AM - 10:00 PM</div>
                  <div>Saturday - Sunday: 8:00 PM - 9:00 PM</div>
                </div>
              </div>
            </div>
            {/* <div className="pt-4">
              <p className="text-gray-400 text-xs">
                Free delivery on orders over ₹500
              </p>
            </div> */}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 ByteBite. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-red-500 transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 