import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import Badge from '../components/ui/Badge';
import {
  Store,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  Store as StoreIcon,
  Star,
  LayoutDashboard,
  CheckCircle2
} from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide both your email address and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;

      login(token, user);
      addToast(`Welcome back, ${user.name}!`, 'success');

      if (user.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else if (user.role === 'STORE_OWNER') {
        navigate('/owner/dashboard');
      } else {
        navigate('/stores');
      }
    } catch (err) {
      console.error('Login error:', err);
      const msg = err.response?.data?.message || 'Authentication failed. Please check your credentials.';
      setError(msg);
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white relative overflow-hidden">
      
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT COLUMN: Branding & Highlights (Desktop 6 cols) */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left pr-0 lg:pr-6">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Store className="h-4 w-4 text-blue-400" />
            <span>Store Rating System</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Rate Stores & Track Analytics <span className="text-blue-400">In Real-Time</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium max-w-lg mx-auto lg:mx-0">
            A complete full-stack platform built for the Roxiler Campus Challenge supporting Admins, Normal Users, and Store Owners.
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
            <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700/80 flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
              <Star className="h-5 w-5 text-amber-400 fill-amber-400 mb-1" />
              <h4 className="text-xs font-bold text-white">Rate Stores</h4>
              <p className="text-[11px] text-slate-400">1 to 5 star rating submission & editing</p>
            </div>

            <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700/80 flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
              <StoreIcon className="h-5 w-5 text-purple-400 mb-1" />
              <h4 className="text-xs font-bold text-white">Manage Stores</h4>
              <p className="text-[11px] text-slate-400">Store owner profile & catalog management</p>
            </div>

            <div className="p-3.5 bg-slate-800/80 rounded-2xl border border-slate-700/80 flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
              <LayoutDashboard className="h-5 w-5 text-blue-400 mb-1" />
              <h4 className="text-xs font-bold text-white">Role Dashboards</h4>
              <p className="text-[11px] text-slate-400">Dedicated portals for Admin, User & Owner</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Login Card (Desktop 6 cols) */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div className="bg-white text-slate-900 py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-slate-200">
            
            <div className="mb-6">
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                Sign In to Account
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Enter your credentials to access your dashboard
              </p>
            </div>

            <Notification message={error} type="error" onClose={() => setError('')} />

            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. admin@roxiler.com"
                icon={Mail}
                required
              />

              <Input
                label="Password"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                icon={Lock}
                required
              />

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center space-x-2 text-slate-600 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4 border-slate-300"
                  />
                  <span>Remember session</span>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                className="w-full shadow-lg shadow-blue-600/20 mt-2"
                icon={ArrowRight}
                iconPosition="right"
              >
                Sign In
              </Button>
            </form>

            {/* Quick Demo Credentials Autofill Choices */}
            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Quick Demo Credentials
                </span>
                <span className="text-[10px] text-blue-600 font-bold">Click to autofill</span>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin@roxiler.com', 'Admin@1234')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl border border-amber-200/80 bg-amber-50/40 hover:bg-amber-100/60 transition-all text-xs text-amber-900 cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-4 w-4 text-amber-600" />
                    <span className="font-bold">System Admin</span>
                  </div>
                  <Badge variant="admin" size="sm">admin@roxiler.com</Badge>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('user1@roxiler.com', 'User@1234')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/40 hover:bg-emerald-100/60 transition-all text-xs text-emerald-900 cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <UserCheck className="h-4 w-4 text-emerald-600" />
                    <span className="font-bold">Normal User</span>
                  </div>
                  <Badge variant="user" size="sm">user1@roxiler.com</Badge>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('owner@roxiler.com', 'Owner@1234')}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl border border-purple-200/80 bg-purple-50/40 hover:bg-purple-100/60 transition-all text-xs text-purple-900 cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <StoreIcon className="h-4 w-4 text-purple-600" />
                    <span className="font-bold">Store Owner</span>
                  </div>
                  <Badge variant="owner" size="sm">owner@roxiler.com</Badge>
                </button>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-500 font-medium">
                Don't have an account?{' '}
                <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700 underline">
                  Sign up as Normal User
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
