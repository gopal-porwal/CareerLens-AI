import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, User, LogOut, Sparkles } from 'lucide-react';
import Button from './ui/Button';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'glass border-b border-slate-200/50 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="bg-gradient-to-br from-primary-500 to-indigo-600 p-2 rounded-xl shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-105">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="font-extrabold text-2xl text-slate-900 tracking-tight">
                CareerLens<span className="text-primary-600">.ai</span>
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-5">
            {isAuthenticated ? (
              <>
                <Link to="/analyze" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors">
                  <Sparkles className="h-4 w-4" /> Analyze
                </Link>
                <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
                <Link to="/profile" className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition-all">
                  <div className="bg-white p-1 rounded-full shadow-sm">
                    <User className="h-3.5 w-3.5 text-slate-600" />
                  </div>
                  {user?.name?.split(' ')[0] || 'Profile'}
                </Link>
                <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors" title="Log out">
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
                  Sign in
                </Link>
                <Link to="/register">
                  <Button variant="primary" className="!py-2 !px-4 text-sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
