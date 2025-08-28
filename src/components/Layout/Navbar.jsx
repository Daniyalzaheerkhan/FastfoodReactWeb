import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { logout } from '../../store/slices/authSlice';
import { ShoppingCart, User, LogOut, Home, Settings } from 'lucide-react';

const Navbar = () => {
  const { user, role, isAuthenticated } = useSelector(state => state.auth);
  const { itemCount } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getRoleColor = () => {
    switch (role) {
      case 'admin': return 'bg-red-600';
      case 'manager': return 'bg-orange-600';
      default: return 'bg-purple-600';
    }
  };

  return (
    <nav className="bg-primary text-highlight shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-highlight rounded-full flex items-center justify-center">
              <span className="text-accent font-bold text-xl">F</span>
            </div>
            <span className="text-accent font-bold text-xl">Fried Universe</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-orange-300 transition-colors flex items-center space-x-1">
              <Home size={18} />
              <span>Home</span>
            </Link>
            
            {isAuthenticated && role === 'customer' && (
              <Link to="/menu" className="text-white hover:text-orange-300 transition-colors">
                Menu
              </Link>
            )}
            
            {isAuthenticated && role === 'admin' && (
              <>
                <Link to="/admin/dashboard" className="text-white hover:text-yellow-300 transition-colors">
                  Dashboard
                </Link>
                <Link to="/admin/products" className="text-white hover:text-yellow-300 transition-colors">
                  Products
                </Link>
                <Link to="/admin/branches" className="text-white hover:text-yellow-300 transition-colors">
                  Branches
                </Link>
              </>
            )}
            
            {isAuthenticated && role === 'manager' && (
              <>
                <Link to="/manager/dashboard" className="text-white hover:text-yellow-300 transition-colors">
                  Dashboard
                </Link>
                <Link to="/manager/products" className="text-white hover:text-yellow-300 transition-colors">
                  Products
                </Link>
              </>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {isAuthenticated && role === 'customer' && (
              <Link to="/cart" className="relative text-white hover:text-yellow-300 transition-colors">
                <ShoppingCart size={24} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getRoleColor()}`}>
                  {role?.toUpperCase()}
                </div>
                <div className="flex items-center space-x-2 text-white">
                  <User size={20} />
                  <span className="hidden sm:block">{user?.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-white hover:text-yellow-300 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="bg-white text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-yellow-100 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-yellow-400 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-yellow-300 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;