import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import Card from '../components/ui/Card';
import {
  validateEmail,
  validateName,
  validateAddress,
  validatePassword
} from '../utils/validation';
import { UserPlus, User, Mail, Lock, MapPin, Shield, ArrowLeft } from 'lucide-react';

const AddUserPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'USER'
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    const nameErr = validateName(formData.name);
    if (nameErr) newErrors.name = nameErr;

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const passErr = validatePassword(formData.password);
    if (passErr) newErrors.password = passErr;

    const addrErr = validateAddress(formData.address);
    if (addrErr) newErrors.address = addrErr;

    if (!['ADMIN', 'USER', 'STORE_OWNER'].includes(formData.role)) {
      newErrors.role = 'Please select a valid role.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSuccess('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      await api.post('/admin/users', formData);
      setSuccess(`User "${formData.name.trim()}" created successfully as ${formData.role}!`);
      setTimeout(() => {
        navigate('/admin/users');
      }, 1200);
    } catch (err) {
      console.error('Error creating user:', err);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setServerError(err.response?.data?.message || 'Failed to create user.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <Link
        to="/admin/users"
        className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-slate-900 mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
        Back to Users Directory
      </Link>

      <Card padding="p-0">
        <div className="bg-slate-900 p-6 text-white flex items-center space-x-3">
          <div className="bg-blue-600 p-3 rounded-2xl">
            <UserPlus className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Add System User</h1>
            <p className="text-xs text-slate-400">
              Register an Admin, Normal User, or Store Owner profile
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <Notification message={serverError} type="error" onClose={() => setServerError('')} />
          <Notification message={success} type="success" />

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <Input
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. System Administrator User Roxiler"
              icon={User}
              maxLength={60}
              showCounter
              error={errors.name}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  User Role *
                </label>
                <div className="relative rounded-xl shadow-2xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Shield className="h-4 w-4" />
                  </div>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="USER">NORMAL USER</option>
                    <option value="ADMIN">ADMIN</option>
                    <option value="STORE_OWNER">STORE OWNER</option>
                  </select>
                </div>
                {errors.role && <p className="text-xs text-red-600">{errors.role}</p>}
              </div>
            </div>

            <Input
              label="Initial Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="8-16 chars, 1 Uppercase, 1 Special"
              icon={Lock}
              helperText="Must be 8 to 16 characters with 1 uppercase letter and 1 special symbol."
              error={errors.password}
              required
            />

            <Input
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter full physical address..."
              icon={MapPin}
              multiline
              rows={3}
              maxLength={400}
              showCounter
              error={errors.address}
              required
            />

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <Link to="/admin/users">
                <Button variant="outline" size="md">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" variant="primary" size="md" isLoading={loading}>
                Create User Profile
              </Button>
            </div>

          </form>
        </div>
      </Card>

    </div>
  );
};

export default AddUserPage;
