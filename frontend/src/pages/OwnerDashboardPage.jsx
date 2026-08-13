import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import Card, { CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import StarRating from '../components/StarRating';
import { CardSkeleton } from '../components/ui/LoadingSkeleton';
import { Store, Star, Users, MapPin, Mail, ArrowRight } from 'lucide-react';

const OwnerDashboardPage = () => {
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOwnerDashboard();
  }, []);

  const fetchOwnerDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get('/owner/dashboard');
      setStoreData(res.data.store);
    } catch (err) {
      console.error('Error fetching owner dashboard:', err);
      setError(err.response?.data?.message || 'Failed to load store metrics.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <PageHeader
        icon={Store}
        badgeText="Store Owner Portal"
        badgeVariant="owner"
        title="Store Analytics & Performance"
        subtitle="Monitor customer rating metrics and review submissions for your registered store"
      />

      <Notification message={error} type="error" onClose={() => setError('')} />

      {loading ? (
        <div className="space-y-6">
          <CardSkeleton />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      ) : storeData ? (
        <div className="space-y-8">
          
          {/* Main Store Banner Card */}
          <Card padding="p-0" className="border-purple-200">
            <div className="bg-slate-900 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center space-x-4">
                <div className="bg-purple-600 p-4 rounded-2xl">
                  <Store className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight">{storeData.name}</h2>
                  <p className="text-xs text-purple-200 flex items-center mt-1 font-medium">
                    <Mail className="h-3.5 w-3.5 mr-1 text-purple-300" />
                    {storeData.email}
                  </p>
                </div>
              </div>

              <Link to="/owner/ratings">
                <Button variant="purple" size="md" icon={Users}>
                  Customer Ratings List
                </Button>
              </Link>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-200/80">
              <div className="flex items-start space-x-2 text-xs font-semibold text-slate-700">
                <MapPin className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 uppercase tracking-wider block">Physical Address</span>
                  <span className="text-sm font-medium text-slate-800">{storeData.address}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Average Rating Card */}
            <Card hoverEffect className="border-amber-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Store Average Rating
                  </p>
                  <div className="flex items-baseline space-x-2 mt-2">
                    <span className="text-4xl font-black text-slate-900">
                      {storeData.averageRating.toFixed(1)}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">/ 5.0 Stars</span>
                  </div>
                  <div className="mt-3">
                    <StarRating rating={storeData.averageRating} readOnly size="md" showText={false} />
                  </div>
                </div>
                <div className="bg-amber-50 p-4 rounded-2xl text-amber-500 shadow-xs">
                  <Star className="h-10 w-10 fill-amber-400" />
                </div>
              </div>
            </Card>

            {/* Total Ratings Card */}
            <Card hoverEffect className="border-purple-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Total Ratings Submitted
                  </p>
                  <span className="text-4xl font-black text-slate-900 mt-2 block">
                    {storeData.totalRatings}
                  </span>
                  <p className="text-xs text-slate-500 mt-2 font-medium">
                    Unique customer submissions
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-2xl text-purple-600 shadow-xs">
                  <Users className="h-10 w-10" />
                </div>
              </div>
            </Card>

          </div>

          {/* Customer Reviews Banner */}
          <div className="bg-gradient-to-r from-purple-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-xl font-bold tracking-tight">Inspect Customer Reviews</h3>
              <p className="text-purple-200 text-xs sm:text-sm mt-1">
                View names, emails, and exact 1–5 star ratings submitted by normal users.
              </p>
            </div>
            <Link to="/owner/ratings">
              <Button variant="outline" size="lg" className="bg-white text-purple-950 hover:bg-purple-50 border-none font-bold">
                View Ratings List <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

        </div>
      ) : (
        <Card className="p-12 text-center text-slate-500">
          <p className="text-lg font-bold text-slate-800">No Store Configured</p>
          <p className="text-xs mt-1">Please contact your administrator to assign a store profile.</p>
        </Card>
      )}

    </div>
  );
};

export default OwnerDashboardPage;
