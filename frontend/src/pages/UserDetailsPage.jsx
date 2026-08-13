import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import Card, { CardTitle, CardDescription } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import StarRating, { RatingBreakdown } from '../components/StarRating';
import { TableRowSkeleton } from '../components/ui/LoadingSkeleton';
import { User, Mail, MapPin, Shield, Store, ArrowLeft, Star, Calendar } from 'lucide-react';

const UserDetailsPage = () => {
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/admin/users/${id}`);
      setUserDetails(res.data.user);
    } catch (err) {
      console.error('Error fetching user details:', err);
      setError(err.response?.data?.message || 'Failed to load user profile details.');
    } finally {
      setLoading(false);
    }
  };

  const getBadgeVariant = (role) => {
    if (role === 'ADMIN') return 'admin';
    if (role === 'STORE_OWNER') return 'owner';
    return 'user';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Back button */}
      <Link
        to="/admin/users"
        className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-slate-900 mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-0.5 transition-transform" />
        Back to Users Directory
      </Link>

      <Notification message={error} type="error" onClose={() => setError('')} />

      {loading ? (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 animate-pulse space-y-4">
          <div className="h-6 bg-slate-200 rounded-md w-1/3"></div>
          <div className="h-4 bg-slate-100 rounded-md w-1/2"></div>
        </div>
      ) : userDetails && (
        <div className="space-y-6">
          
          {/* Main User Card */}
          <Card padding="p-0">
            <div className="bg-slate-900 p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600 p-4 rounded-2xl">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black tracking-tight">{userDetails.name}</h1>
                  <p className="text-xs text-slate-300 flex items-center mt-1 font-medium">
                    <Mail className="h-3.5 w-3.5 mr-1 text-slate-400" />
                    {userDetails.email}
                  </p>
                </div>
              </div>

              <div>
                <Badge variant={getBadgeVariant(userDetails.role)} size="lg">
                  {userDetails.role === 'STORE_OWNER' ? 'Store Owner' : userDetails.role}
                </Badge>
              </div>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50">
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
                <div className="flex items-center text-xs text-slate-400 font-extrabold tracking-wider uppercase mb-1">
                  <MapPin className="h-4 w-4 mr-1.5 text-blue-600" />
                  Address
                </div>
                <p className="text-sm font-semibold text-slate-800">{userDetails.address}</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-2xs">
                <div className="flex items-center text-xs text-slate-400 font-extrabold tracking-wider uppercase mb-1">
                  <Calendar className="h-4 w-4 mr-1.5 text-blue-600" />
                  Member Since
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  {new Date(userDetails.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>

          {/* STORE OWNER SPECIFIC SECTION */}
          {userDetails.role === 'STORE_OWNER' && (
            <Card padding="p-0" className="border-purple-200">
              <div className="bg-purple-900 p-6 text-white flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-700 p-3 rounded-2xl">
                    <Store className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold tracking-tight">Store Rating Performance</h2>
                    <p className="text-xs text-purple-200">Store average rating & review breakdown</p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {userDetails.storeDetails ? (
                  <div className="space-y-6">
                    
                    <div className="bg-purple-50/70 rounded-2xl p-6 border border-purple-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold text-purple-600 uppercase tracking-wider">
                          Registered Store
                        </span>
                        <h3 className="text-2xl font-black text-slate-900">
                          {userDetails.storeDetails.name}
                        </h3>
                        <p className="text-xs text-slate-600 font-medium">{userDetails.storeDetails.address}</p>
                        <p className="text-xs text-slate-400 font-mono">{userDetails.storeDetails.email}</p>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-purple-200 shadow-sm text-center min-w-[200px]">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                          Overall Store Rating
                        </p>
                        <div className="text-4xl font-black text-slate-900 my-1">
                          {userDetails.storeDetails.averageRating.toFixed(1)}
                          <span className="text-xs text-slate-400 font-normal"> / 5.0</span>
                        </div>
                        <div className="flex justify-center my-1">
                          <StarRating rating={userDetails.storeDetails.averageRating} readOnly size="sm" showText={false} />
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          {userDetails.storeDetails.totalRatingsCount} rating(s)
                        </p>
                      </div>
                    </div>

                    {/* Breakdown distribution bar */}
                    {userDetails.storeDetails.ratings.length > 0 && (
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                          Rating Distribution Breakdown
                        </h4>
                        <RatingBreakdown ratings={userDetails.storeDetails.ratings} />
                      </div>
                    )}

                    {/* Customer ratings table */}
                    <div className="border border-slate-200 rounded-2xl overflow-hidden">
                      <table className="min-w-full divide-y divide-slate-200 text-sm">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-4 py-3 text-left font-bold text-slate-600">Customer</th>
                            <th className="px-4 py-3 text-left font-bold text-slate-600">Email</th>
                            <th className="px-4 py-3 text-left font-bold text-slate-600">Rating</th>
                            <th className="px-4 py-3 text-right font-bold text-slate-600">Submitted Date</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {userDetails.storeDetails.ratings.map((r) => (
                            <tr key={r.id} className="hover:bg-slate-50">
                              <td className="px-4 py-3.5 font-bold text-slate-900">{r.user.name}</td>
                              <td className="px-4 py-3.5 text-slate-600">{r.user.email}</td>
                              <td className="px-4 py-3.5">
                                <StarRating rating={r.rating} readOnly size="sm" />
                              </td>
                              <td className="px-4 py-3.5 text-right text-slate-400 text-xs font-mono">
                                {new Date(r.createdAt).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                ) : (
                  <div className="p-8 text-center text-slate-500">
                    <p className="font-bold text-slate-700">No Store Assigned</p>
                    <p className="text-xs mt-1">This Store Owner does not have a registered store profile.</p>
                  </div>
                )}
              </div>
            </Card>
          )}

        </div>
      )}

    </div>
  );
};

export default UserDetailsPage;
