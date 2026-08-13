import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/ui/PageHeader';
import SearchBar from '../components/ui/SearchBar';
import SortControl from '../components/ui/SortControl';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Notification from '../components/Notification';
import StarRating from '../components/StarRating';
import EmptyState from '../components/ui/EmptyState';
import { StoreCardSkeleton } from '../components/ui/LoadingSkeleton';
import { Store, Star, Edit3, Send, RefreshCw, MapPin } from 'lucide-react';

const UserStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Search & Sorting controls
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  // Rating Modal state
  const [activeStoreRatingModal, setActiveStoreRatingModal] = useState(null);
  const [selectedRating, setSelectedRating] = useState(5);
  const [submittingRating, setSubmittingRating] = useState(false);

  const { role } = useAuth();

  useEffect(() => {
    fetchStores();
  }, [sortBy, sortOrder]);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (sortBy) params.append('sortBy', sortBy);
      if (sortOrder) params.append('sortOrder', sortOrder);

      const res = await api.get(`/stores?${params.toString()}`);
      setStores(res.data.stores);
    } catch (err) {
      console.error('Error fetching stores:', err);
      setError(err.response?.data?.message || 'Failed to load store ratings catalog.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleReset = () => {
    setSearch('');
    setSortBy('name');
    setSortOrder('asc');
  };

  const openRatingModal = (store) => {
    setActiveStoreRatingModal(store);
    setSelectedRating(store.userSubmittedRating || 5);
  };

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (!activeStoreRatingModal) return;

    setError('');
    setSuccess('');
    setSubmittingRating(true);

    const storeId = activeStoreRatingModal.id;
    const isModify = activeStoreRatingModal.userSubmittedRating !== null && activeStoreRatingModal.userSubmittedRating !== undefined;

    try {
      if (isModify) {
        await api.put(`/stores/${storeId}/ratings`, { rating: selectedRating });
        setSuccess(`Updated your rating for "${activeStoreRatingModal.name}" to ${selectedRating} stars!`);
      } else {
        await api.post(`/stores/${storeId}/ratings`, { rating: selectedRating });
        setSuccess(`Submitted ${selectedRating} star rating for "${activeStoreRatingModal.name}"!`);
      }

      setActiveStoreRatingModal(null);
      fetchStores();
    } catch (err) {
      console.error('Error submitting rating:', err);
      setError(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setSubmittingRating(false);
    }
  };

  const sortOptions = [
    { field: 'name', label: 'Store Name' },
    { field: 'overallRating', label: 'Overall Rating' },
    { field: 'address', label: 'Address Location' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Page Header */}
      <PageHeader
        icon={Store}
        badgeText="Explore & Rate Stores"
        badgeVariant="primary"
        title="Store Ratings Hub"
        subtitle="Search stores by Name or Address and submit your 1–5 star ratings"
      />

      <Notification message={error} type="error" onClose={() => setError('')} />
      <Notification message={success} type="success" onClose={() => setSuccess('')} />

      {/* Search & Sort Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          onSubmit={handleSearchSubmit}
          onClear={() => {
            setSearch('');
            fetchStores();
          }}
          placeholder="Search by Store Name or Address (e.g. Pune, Central Plaza...)"
          className="max-w-xl"
        />

        <div className="flex items-center space-x-3 w-full md:w-auto">
          <SortControl
            options={sortOptions}
            currentSortBy={sortBy}
            currentSortOrder={sortOrder}
            onSortChange={(b, o) => {
              setSortBy(b);
              setSortOrder(o);
            }}
          />

          <button
            type="button"
            onClick={fetchStores}
            title="Refresh List"
            className="p-2 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Store Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StoreCardSkeleton />
          <StoreCardSkeleton />
          <StoreCardSkeleton />
        </div>
      ) : stores.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No stores found"
          description="We couldn't find any stores matching your search term."
          actionLabel="Reset Search & Filters"
          onAction={handleReset}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => {
            const hasRated = store.userSubmittedRating !== null && store.userSubmittedRating !== undefined;

            return (
              <Card
                key={store.id}
                hoverEffect
                className="flex flex-col justify-between border-slate-200/90 group"
              >
                <div>
                  {/* Top Row: Title & Overall Rating Badge */}
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <h3 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors line-clamp-1">
                      {store.name}
                    </h3>
                    <div className="bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1 rounded-xl text-xs font-bold flex items-center space-x-1 flex-shrink-0">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span>{store.overallRating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start text-xs text-slate-500 mb-4 space-x-1.5">
                    <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{store.address}</span>
                  </div>

                  {/* Rating Stars Summary */}
                  <div className="bg-slate-50/80 p-3 rounded-xl border border-slate-100 mb-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                        Overall Community Rating
                      </span>
                      <StarRating rating={store.overallRating} readOnly size="xs" showText={false} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500">
                      {store.totalRatings} rating{store.totalRatings !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                {/* Bottom Row: User's Rating & Submit/Modify Action */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                      My Submitted Rating
                    </span>
                    {hasRated ? (
                      <div className="flex items-center space-x-1 text-xs font-bold text-emerald-700">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>{store.userSubmittedRating} / 5 Stars</span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Not rated yet</span>
                    )}
                  </div>

                  {role === 'USER' && (
                    <Button
                      onClick={() => openRatingModal(store)}
                      variant={hasRated ? 'amber' : 'primary'}
                      size="sm"
                      icon={hasRated ? Edit3 : Star}
                    >
                      {hasRated ? 'Modify' : 'Rate'}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Interactive Rating Modal */}
      <Modal
        isOpen={!!activeStoreRatingModal}
        onClose={() => setActiveStoreRatingModal(null)}
        title={
          activeStoreRatingModal?.userSubmittedRating !== null && activeStoreRatingModal?.userSubmittedRating !== undefined
            ? 'Modify Your Store Rating'
            : 'Submit Store Rating'
        }
        subtitle={activeStoreRatingModal?.name}
      >
        <form onSubmit={handleRatingSubmit} className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center justify-center space-y-3">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
              Click Stars to Rate (1 to 5)
            </span>
            
            <StarRating
              rating={selectedRating}
              onRate={(val) => setSelectedRating(val)}
              readOnly={false}
              size="lg"
              showText={false}
            />

            <span className="text-xl font-black text-amber-600">
              {selectedRating} out of 5 Stars
            </span>
          </div>

          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setActiveStoreRatingModal(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={submittingRating}
              icon={Send}
            >
              Save Rating
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default UserStoresPage;
