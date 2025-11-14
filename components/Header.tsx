import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Logo } from '../constants';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-medium transition ${isActive ? 'text-blue-400' : 'hover:text-blue-400'}`;

  return (
    <header className="fixed w-full z-50 py-4 px-6 lg:px-12 backdrop-blur-sm bg-opacity-20 bg-gray-900">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <NavLink to={isAuthenticated ? "/dashboard" : "/"}>
          <Logo />
        </NavLink>
        
        {isAuthenticated && (
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/dashboard" className={getNavLinkClass}>Dashboard</NavLink>
            <NavLink to="/features" className={getNavLinkClass}>Resources</NavLink>
            <NavLink to="/vc-simulation" className={getNavLinkClass}>VC Sim</NavLink>
            <NavLink to="/terms" className={getNavLinkClass}>Glossary</NavLink>
          </nav>
        )}
        
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              <span className="hidden sm:block text-gray-300">Hello, {user?.name.split(' ')[0]}!</span>
              <button onClick={handleLogout} className="btn-outline px-5 py-2 rounded-lg font-medium">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="hidden md:block font-medium hover:text-blue-400 transition">Sign In</NavLink>
              <NavLink to="/signup" className="btn-primary px-5 py-2 rounded-lg font-medium flex items-center">
                Get Started
                <i className="fas fa-arrow-right ml-2"></i>
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
