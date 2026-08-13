import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import Card, { CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import { CardSkeleton } from '../components/ui/LoadingSkeleton';
import { Users, ShoppingBag, Star, UserPlus, Store, ArrowRight, ShieldCheck, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/dashboard');
      setStats(res.data);
    } catch (err) {
      console.error('Error fetching admin dashboard stats:', err);
      setError(err.response?.data?.message || 'Failed to load system dashboard stats.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <PageHeader
        icon={ShieldCheck}
        badgeText="System Administration"
        badgeVariant="admin"
        title="Admin Control Dashboard"
        subtitle="Platform metric overview for registered users, store listings, and customer rating submissions"
      >
        <Link to="/admin/add-user">
          <Button variant="outline" size="sm" icon={UserPlus}>
            Add User
          </Button>
        </Link>
        <Link to="/admin/add-store">
          <Button variant="purple" size="sm" icon={Store}>
            Add Store
          </Button>
        </Link>
      </PageHeader>

      <Notification message={error} type="error" onClose={() => setError('')} />

      {/* KPI Metrics Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          
          {/* Total Users */}
          <Card hoverEffect className="group border-blue-100 hover:border-blue-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Total System Users
                </p>
                <h3 className="text-4xl font-black text-slate-900 mt-2">
                  {stats.totalUsers}
                </h3>
              </div>
              <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:scale-110 transition-transform duration-200 shadow-xs">
                <Users className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Admins, Owners & Users</span>
              <Link to="/admin/users" className="font-bold text-blue-600 hover:text-blue-800 flex items-center">
                Manage <ArrowRight className="h-3 w-3 ml-1" />
              </Link>
            </div>
          </Card>

          {/* Total Stores */}
          <Card hoverEffect className="group border-purple-100 hover:border-purple-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Registered Stores
                </p>
                <h3 className="text-4xl font-black text-slate-900 mt-2">
                  {stats.totalStores}
                </h3>
              </div>
              <div className="bg-purple-50 p-4 rounded-2xl text-purple-600 group-hover:scale-110 transition-transform duration-200 shadow-xs">
                <ShoppingBag className="h-7 w-7" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Active Store Listings</span>
              <Link to="/admin/stores" className="font-bold text-purple-600 hover:text-purple-800 flex items-center">
                Manage <ArrowRight className="h-3 w-3 ml-1" />
              </Link>
            </div>
          </Card>

          {/* Total Ratings */}
          <Card hoverEffect className="group border-amber-100 hover:border-amber-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  Submitted Ratings
                </p>
                <h3 className="text-4xl font-black text-slate-900 mt-2">
                  {stats.totalRatings}
                </h3>
              </div>
              <div className="bg-amber-50 p-4 rounded-2xl text-amber-500 group-hover:scale-110 transition-transform duration-200 shadow-xs">
                <Star className="h-7 w-7 fill-amber-400" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">From Normal Users</span>
              <span className="font-bold text-amber-700">1 to 5 Stars</span>
            </div>
          </Card>

        </div>
      )}

      {/* Quick Action Navigation Grid */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Activity className="h-48 w-48 text-blue-400" />
        </div>

        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-1 tracking-tight">Admin Management Controls</h2>
          <p className="text-slate-400 text-xs sm:text-sm mb-6">Perform administration tasks directly</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <Link
              to="/admin/users"
              className="p-5 bg-slate-800/90 rounded-2xl hover:bg-slate-800 transition-all border border-slate-700/80 hover:border-slate-600 flex items-center space-x-3.5 group"
            >
              <div className="bg-blue-600/20 p-3 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Users Directory</h4>
                <p className="text-xs text-slate-400 mt-0.5">Filter & inspect users</p>
              </div>
            </Link>

            <Link
              to="/admin/stores"
              className="p-5 bg-slate-800/90 rounded-2xl hover:bg-slate-800 transition-all border border-slate-700/80 hover:border-slate-600 flex items-center space-x-3.5 group"
            >
              <div className="bg-purple-600/20 p-3 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Stores Catalog</h4>
                <p className="text-xs text-slate-400 mt-0.5">Manage store ratings</p>
              </div>
            </Link>

            <Link
              to="/admin/add-user"
              className="p-5 bg-slate-800/90 rounded-2xl hover:bg-slate-800 transition-all border border-slate-700/80 hover:border-slate-600 flex items-center space-x-3.5 group"
            >
              <div className="bg-emerald-600/20 p-3 rounded-xl text-emerald-400 group-hover:scale-110 transition-transform">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Create User</h4>
                <p className="text-xs text-slate-400 mt-0.5">Admin, User, Owner</p>
              </div>
            </Link>

            <Link
              to="/admin/add-store"
              className="p-5 bg-slate-800/90 rounded-2xl hover:bg-slate-800 transition-all border border-slate-700/80 hover:border-slate-600 flex items-center space-x-3.5 group"
            >
              <div className="bg-amber-600/20 p-3 rounded-xl text-amber-400 group-hover:scale-110 transition-transform">
                <Store className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Create Store</h4>
                <p className="text-xs text-slate-400 mt-0.5">Assign store owner</p>
              </div>
            </Link>

          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
