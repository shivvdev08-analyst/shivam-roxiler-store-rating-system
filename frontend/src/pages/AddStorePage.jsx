import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import Card from '../components/ui/Card';
import { validateEmail, validateAddress } from '../utils/validation';
import { Store, Mail, MapPin, User, ArrowLeft, PlusCircle } from 'lucide-react';

const AddStorePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    ownerId: ''
  });

  const [storeOwners, setStoreOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingOwners, setFetchingOwners] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchStoreOwners();
  }, []);

  const fetchStoreOwners = async () => {
    try {
      setFetchingOwners(true);
      const res = await api.get('/admin/users?role=STORE_OWNER');
      setStoreOwners(res.data.users);
    } catch (err) {
      console.error('Error fetching store owners:', err);
      setServerError('Failed to load list of Store Owners.');
    } finally {
      setFetchingOwners(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Store name is required.';
    }

    const emailErr = validateEmail(formData.email);
    if (emailErr) newErrors.email = emailErr;

    const addrErr = validateAddress(formData.address);
    if (addrErr) newErrors.address = addrErr;

    if (!formData.ownerId) {
      newErrors.ownerId = 'Please select a Store Owner.';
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
      await api.post('/admin/stores', {
        ...formData,
        ownerId: parseInt(formData.ownerId)
      });
      setSuccess(`Store "${formData.name.trim()}" registered successfully!`);
      setTimeout(() => {
        navigate('/admin/stores');
      }, 1200);
    } catch (err) {
      console.error('Error creating store:', err);
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setServerError(err.response?.data?.message || 'Failed to create store profile.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <Link
        to="/admin/stores"
        className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-slate-900 mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
        Back to Stores Catalog
      </Link>

      <Card padding="p-0">
        <div className="bg-slate-900 p-6 text-white flex items-center space-x-3">
          <div className="bg-purple-600 p-3 rounded-2xl">
            <Store className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Add New Store</h1>
            <p className="text-xs text-slate-400">
              Register a store profile and assign a designated Store Owner
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <Notification message={serverError} type="error" onClose={() => setServerError('')} />
          <Notification message={success} type="success" />

          <form onSubmit={handleSubmit} className="space-y-5">
            
            <Input
              label="Store Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Tech Superstore Central Hub"
              icon={Store}
              error={errors.name}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Store Official Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. store@roxiler.com"
                icon={Mail}
                error={errors.email}
                required
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  Assigned Store Owner *
                </label>
                <div className="relative rounded-xl shadow-2xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-4 w-4" />
                  </div>
                  <select
                    name="ownerId"
                    value={formData.ownerId}
                    onChange={handleChange}
                    disabled={fetchingOwners}
                    className="block w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
                  >
                    <option value="">-- Select Store Owner --</option>
                    {storeOwners.map((owner) => (
                      <option key={owner.id} value={owner.id}>
                        {owner.name} ({owner.email})
                      </option>
                    ))}
                  </select>
                </div>
                {errors.ownerId && <p className="text-xs text-red-600">{errors.ownerId}</p>}
              </div>
            </div>

            <Input
              label="Store Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter complete store physical address..."
              icon={MapPin}
              multiline
              rows={3}
              maxLength={400}
              showCounter
              error={errors.address}
              required
            />

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <Link to="/admin/stores">
                <Button variant="outline" size="md">
                  Cancel
                </Button>
              </Link>
              <Button
                type="submit"
                variant="purple"
                size="md"
                isLoading={loading}
                isDisabled={storeOwners.length === 0}
                icon={PlusCircle}
              >
                Create Store Profile
              </Button>
            </div>

          </form>
        </div>
      </Card>

    </div>
  );
};

export default AddStorePage;
