import React from 'react';
import { Logo } from '../constants';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-900 py-12 px-6 lg:px-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Logo />
            <p className="text-gray-400 my-4">
              Empowering businesses with intelligent solutions for the digital age.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition">
                <i className="fab fa-twitter text-gray-300 hover:text-white"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition">
                <i className="fab fa-linkedin-in text-gray-300 hover:text-white"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-500 transition">
                <i className="fab fa-facebook-f text-gray-300 hover:text-white"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Platform</h3>
            <ul className="space-y-3">
              <li><NavLink to="/dashboard" className="text-gray-400 hover:text-blue-400 transition">Dashboard</NavLink></li>
              <li><NavLink to="/features" className="text-gray-400 hover:text-blue-400 transition">AI Business Canvas</NavLink></li>
              <li><NavLink to="/vc-simulation" className="text-gray-400 hover:text-blue-400 transition">VC Simulation</NavLink></li>
              <li><NavLink to="/terms" className="text-gray-400 hover:text-blue-400 transition">Glossary</NavLink></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Founder's Blog</NavLink></li>
              <li><NavLink to="/terms" className="text-gray-400 hover:text-blue-400 transition">Startup Guides</NavLink></li>
              <li><NavLink to="/dashboard" className="text-gray-400 hover:text-blue-400 transition">Community Forum</NavLink></li>
              <li><NavLink to="/dashboard" className="text-gray-400 hover:text-blue-400 transition">Help Center</NavLink></li>
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Success Stories</NavLink></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">About Biznexus</NavLink></li>
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Careers</NavLink></li>
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Contact Us</NavLink></li>
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Terms of Service</NavLink></li>
              <li><NavLink to="/" className="text-gray-400 hover:text-blue-400 transition">Privacy Policy</NavLink></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Biznexus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;