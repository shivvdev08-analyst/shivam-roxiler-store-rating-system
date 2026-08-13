import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import {
  validateEmail,
  validateName,
  validateAddress,
  validatePassword
} from '../utils/validation';
import { User, Mail, Lock, MapPin, UserPlus, Check, X, Shield, Star, Store } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: ''
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Password rules checklist flags
  const passLength = formData.password.length >= 8 && formData.password.length <= 16;
  const passUpper = /[A-Z]/.test(formData.password);
  const passSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password);
  const passMatch = formData.password && formData.password === formData.confirmPassword;
  const nameValid = formData.name.trim().length >= 20 && formData.name.trim().length <= 60;

  const validateForm = () => {
    const newErrors = {};

    const nameErr = validateName(formData.name);
    if (nameErr) newErrors.name = nameErr;

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const passErr = validatePassword(formData.password);
    if (passErr) newErrors.password = passErr;

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    const addrErr = validateAddress(formData.address);
    if (addrErr) newErrors.address = addrErr;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        address: formData.address
      });
      const { token, user } = response.data;

      login(token, user);
      addToast('Registration successful! Welcome to Roxiler Store Rating.', 'success');
      navigate('/stores');
    } catch (err) {
      console.error('Registration error:', err);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        const msg = err.response?.data?.message || 'Registration failed. Please try again.';
        setServerError(msg);
        addToast(msg, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[88vh] flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT COLUMN: Hero & Rules (Desktop 5 cols) */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left pr-0 lg:pr-4">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/30 px-3.5 py-1.5 rounded-full text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <UserPlus className="h-4 w-4 text-emerald-400" />
            <span>Normal User Registration</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Join Platform & <span className="text-emerald-400">Rate Stores</span>
          </h1>

          <p className="text-slate-300 text-sm leading-relaxed font-medium">
            Create your account to search stores, submit 1–5 star ratings, and edit your ratings anytime.
          </p>

          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 text-xs space-y-2 text-left">
            <span className="font-bold text-white uppercase tracking-wider text-[11px] block">
              Coding Challenge Validation Rules:
            </span>
            <ul className="space-y-1.5 text-slate-300">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                <span>Name: 20 to 60 characters long</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                <span>Address: Up to 400 characters</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                <span>Password: 8-16 chars, 1 Uppercase, 1 Special</span>
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT COLUMN: Form Card (Desktop 7 cols) */}
        <div className="lg:col-span-7 w-full max-w-lg mx-auto">
          <div className="bg-white text-slate-900 py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-slate-200">
            
            <div className="mb-5">
              <h2 className="text-2xl font-black tracking-tight text-slate-900">
                User Sign Up
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Fill in details to register as a Normal User
              </p>
            </div>

            <Notification message={serverError} type="error" onClose={() => setServerError('')} />

            <form className="space-y-4" onSubmit={handleSubmit}>
              
              {/* Full Name */}
              <div>
                <Input
                  label="Full Name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Normal Demo User One Roxiler"
                  icon={User}
                  maxLength={60}
                  showCounter
                  error={errors.name}
                  required
                />
                <div className="mt-1 text-[11px]">
                  {nameValid ? (
                    <span className="text-emerald-600 font-semibold flex items-center">
                      <Check className="h-3 w-3 mr-1" /> Valid Name Length (20-60 chars)
                    </span>
                  ) : (
                    <span className="text-slate-400">Must be between 20 and 60 characters.</span>
                  )}
                </div>
              </div>

              {/* Email Address */}
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. user@roxiler.com"
                icon={Mail}
                error={errors.email}
                required
              />

              {/* Password */}
              <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="8-16 chars, 1 Uppercase, 1 Special"
                icon={Lock}
                error={errors.password}
                required
              />

              {/* Live Password Rules Indicator */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-[11px] space-y-1">
                <span className="font-semibold text-slate-600 block mb-1">Password Requirements:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  <div className={`flex items-center ${passLength ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                    {passLength ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                    8 to 16 characters
                  </div>
                  <div className={`flex items-center ${passUpper ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                    {passUpper ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                    1 Uppercase letter
                  </div>
                  <div className={`flex items-center ${passSpecial ? 'text-emerald-600 font-semibold' : 'text-slate-400'}`}>
                    {passSpecial ? <Check className="h-3 w-3 mr-1" /> : <X className="h-3 w-3 mr-1" />}
                    1 Special character
                  </div>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <Input
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  icon={Lock}
                  error={errors.confirmPassword}
                  required
                />
                {formData.confirmPassword && (
                  <div className="mt-1 text-[11px]">
                    {passMatch ? (
                      <span className="text-emerald-600 font-semibold flex items-center">
                        <Check className="h-3 w-3 mr-1" /> Passwords match
                      </span>
                    ) : (
                      <span className="text-red-500 font-semibold">Passwords do not match</span>
                    )}
                  </div>
                )}
              </div>

              {/* Address */}
              <Input
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter full physical address..."
                icon={MapPin}
                multiline
                rows={2}
                maxLength={400}
                showCounter
                error={errors.address}
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                className="w-full shadow-lg shadow-blue-600/20 mt-2"
              >
                Register & Sign In
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-500 font-medium">
                Already registered?{' '}
                <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700 underline">
                  Sign in here
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;
