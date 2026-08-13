import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Badge from './ui/Badge';
import {
  Store,
  LogOut,
  KeyRound,
  LayoutDashboard,
  Users,
  ShoppingBag,
  Menu,
  X,
  UserCheck
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, logout, role } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // Role Badge Mapping
  const roleBadgeVariant = {
    ADMIN: 'admin',
    STORE_OWNER: 'owner',
    USER: 'user'
  }[role] || 'default';

  return (
    <header className="bg-slate-900/95 backdrop-blur-md text-white shadow-md sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-gradient-to-tr from-blue-600 to-blue-500 p-2.5 rounded-xl text-white shadow-md group-hover:scale-105 transition-transform duration-200">
                <Store className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-white group-hover:text-blue-200 transition-colors">
                  ROXILER
                </span>
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider -mt-1">
                  Store Rating System
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          {isAuthenticated && (
            <nav className="hidden md:flex items-center space-x-1">
              
              {/* ADMIN Nav */}
              {role === 'ADMIN' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                      isActive('/admin/dashboard')
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/admin/users"
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                      isActive('/admin/users') || isActive('/admin/add-user')
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Users Directory</span>
                  </Link>
                  <Link
                    to="/admin/stores"
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                      isActive('/admin/stores') || isActive('/admin/add-store')
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Stores Catalog</span>
                  </Link>
                </>
              )}

              {/* NORMAL USER Nav */}
              {role === 'USER' && (
                <Link
                  to="/stores"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                    isActive('/stores')
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Explore Stores</span>
                </Link>
              )}

              {/* STORE OWNER Nav */}
              {role === 'STORE_OWNER' && (
                <>
                  <Link
                    to="/owner/dashboard"
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                      isActive('/owner/dashboard')
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>My Store</span>
                  </Link>
                  <Link
                    to="/owner/ratings"
                    className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-150 ${
                      isActive('/owner/ratings')
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Users className="h-4 w-4" />
                    <span>Customer Ratings</span>
                  </Link>
                </>
              )}
            </nav>
          )}

          {/* User Profile & Actions */}
          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-bold text-slate-200 truncate max-w-[160px]">
                    {user?.name}
                  </span>
                  <div className="self-end mt-0.5">
                    <Badge variant={roleBadgeVariant} size="sm">
                      {role === 'STORE_OWNER' ? 'Store Owner' : role}
                    </Badge>
                  </div>
                </div>

                <Link
                  to="/change-password"
                  title="Change Password"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <KeyRound className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center space-x-1.5 bg-red-600/90 hover:bg-red-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-xs font-bold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm shadow-blue-500/20"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          {isAuthenticated ? (
            <>
              {/* User Identity Box */}
              <div className="p-3 bg-slate-800/80 rounded-xl flex items-center justify-between border border-slate-700 mb-3">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-xs">
                    <UserCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{user?.name}</p>
                    <p className="text-[11px] text-slate-400">{user?.email}</p>
                  </div>
                </div>
                <Badge variant={roleBadgeVariant} size="sm">
                  {role === 'STORE_OWNER' ? 'Owner' : role}
                </Badge>
              </div>

              {/* Navigation Links */}
              {role === 'ADMIN' && (
                <div className="space-y-1">
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    to="/admin/users"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <Users className="h-4 w-4" />
                    <span>Users Directory</span>
                  </Link>
                  <Link
                    to="/admin/stores"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Stores Catalog</span>
                  </Link>
                </div>
              )}

              {role === 'USER' && (
                <Link
                  to="/stores"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Explore Stores</span>
                </Link>
              )}

              {role === 'STORE_OWNER' && (
                <div className="space-y-1">
                  <Link
                    to="/owner/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    <span>My Store Dashboard</span>
                  </Link>
                  <Link
                    to="/owner/ratings"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:bg-slate-800"
                  >
                    <Users className="h-4 w-4" />
                    <span>Customer Ratings</span>
                  </Link>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex flex-col space-y-2">
                <Link
                  to="/change-password"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:bg-slate-800"
                >
                  <KeyRound className="h-4 w-4" />
                  <span>Change Password</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white text-xs font-bold py-2.5 rounded-xl"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col space-y-2 pt-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-xs font-bold text-slate-300 hover:text-white py-2 rounded-xl border border-slate-700"
              >
                Log in
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-xs font-bold text-white bg-blue-600 py-2 rounded-xl"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
