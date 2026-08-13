import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import Notification from '../components/Notification';
import StarRating, { RatingBreakdown } from '../components/StarRating';
import EmptyState from '../components/ui/EmptyState';
import { TableRowSkeleton } from '../components/ui/LoadingSkeleton';
import { Users, Star, ArrowLeft, RefreshCw, Mail, MapPin } from 'lucide-react';

const OwnerRatingsPage = () => {
  const [ratingsData, setRatingsData] = useState({ storeName: '', ratings: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOwnerRatings();
  }, []);

  const fetchOwnerRatings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/owner/ratings');
      setRatingsData(res.data);
    } catch (err) {
      console.error('Error fetching owner ratings:', err);
      setError(err.response?.data?.message || 'Failed to load customer ratings list.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Back button */}
      <Link
        to="/owner/dashboard"
        className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-slate-900 mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
        Back to Owner Dashboard
      </Link>

      <PageHeader
        icon={Users}
        badgeText="Customer Reviews"
        badgeVariant="owner"
        title="Submitted Customer Ratings"
        subtitle={`Ratings submitted by registered normal users for "${ratingsData.storeName}"`}
      >
        <button
          type="button"
          onClick={fetchOwnerRatings}
          className="inline-flex items-center px-3.5 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
        >
          <RefreshCw className="h-4 w-4 mr-1.5 text-slate-400" />
          Refresh List
        </button>
      </PageHeader>

      <Notification message={error} type="error" onClose={() => setError('')} />

      {/* Rating Distribution Breakdown Bar */}
      {!loading && ratingsData.ratings.length > 0 && (
        <Card className="mb-6 bg-slate-50/60 border-slate-200/80">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Rating Distribution Breakdown
          </h3>
          <RatingBreakdown ratings={ratingsData.ratings} />
        </Card>
      )}

      {/* Ratings Table */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Customer</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Email</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Address</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Rating</th>
                  <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                <TableRowSkeleton columns={5} />
                <TableRowSkeleton columns={5} />
                <TableRowSkeleton columns={5} />
              </tbody>
            </table>
          </div>
        ) : ratingsData.ratings.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No customer ratings submitted yet"
            description="Users haven't rated your store profile yet. Check back soon!"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Customer Name
                  </th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Email Address
                  </th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Date Submitted
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {ratingsData.ratings.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    
                    {/* User Name */}
                    <td className="px-4 py-4 text-sm font-bold text-slate-900">
                      {item.user.name}
                    </td>

                    {/* Email */}
                    <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        <span>{item.user.email}</span>
                      </div>
                    </td>

                    {/* Address */}
                    <td className="px-4 py-4 text-sm text-slate-500 max-w-xs truncate" title={item.user.address}>
                      <div className="flex items-center space-x-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{item.user.address}</span>
                      </div>
                    </td>

                    {/* Submitted Rating */}
                    <td className="px-4 py-4 text-sm">
                      <StarRating rating={item.rating} readOnly size="sm" />
                    </td>

                    {/* Date */}
                    <td className="px-4 py-4 text-sm text-right text-slate-400 font-mono text-xs">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default OwnerRatingsPage;
