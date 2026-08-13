import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import SearchBar from '../components/ui/SearchBar';
import Button from '../components/ui/Button';
import Notification from '../components/Notification';
import SortableHeader from '../components/SortableHeader';
import StarRating from '../components/StarRating';
import EmptyState from '../components/ui/EmptyState';
import { TableRowSkeleton } from '../components/ui/LoadingSkeleton';
import { Store, Plus, RefreshCw } from 'lucide-react';

const ManageStoresPage = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & Sorting state
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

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

      const res = await api.get(`/admin/stores?${params.toString()}`);
      setStores(res.data.stores);
    } catch (err) {
      console.error('Error fetching admin stores:', err);
      setError(err.response?.data?.message || 'Failed to fetch store catalog.');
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

  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <PageHeader
        icon={Store}
        badgeText="Store Catalog"
        badgeVariant="primary"
        title="Store Directory & Ratings"
        subtitle="Manage system store profiles, owner assignments, and calculated overall ratings"
      >
        <Link to="/admin/add-store">
          <Button variant="purple" size="sm" icon={Plus}>
            Add New Store
          </Button>
        </Link>
      </PageHeader>

      <Notification message={error} type="error" onClose={() => setError('')} />

      {/* Search Controls */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 mb-6 flex items-center justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          onSubmit={handleSearchSubmit}
          onClear={() => {
            setSearch('');
            fetchStores();
          }}
          placeholder="Search by Store Name, Email, or Address..."
          className="max-w-xl"
        />

        <button
          type="button"
          onClick={fetchStores}
          title="Refresh Stores Catalog"
          className="p-2 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs ml-4 cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Stores Table */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Store Name</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Store Email</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Address</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Store Owner</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Overall Rating</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                <TableRowSkeleton columns={5} />
                <TableRowSkeleton columns={5} />
                <TableRowSkeleton columns={5} />
              </tbody>
            </table>
          </div>
        ) : stores.length === 0 ? (
          <EmptyState
            icon={Store}
            title="No stores found"
            description="Add a new store or clear your search criteria."
            actionLabel="Reset Search"
            onAction={handleReset}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <SortableHeader
                    label="Store Name"
                    field="name"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Store Email"
                    field="email"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Address"
                    field="address"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Store Owner
                  </th>
                  <SortableHeader
                    label="Overall Rating"
                    field="overallRating"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {stores.map((store) => (
                  <tr key={store.id} className="hover:bg-slate-50/80 transition-colors">
                    
                    {/* Store Name */}
                    <td className="px-4 py-4 text-sm font-bold text-slate-900">
                      {store.name}
                    </td>

                    {/* Store Email */}
                    <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                      {store.email}
                    </td>

                    {/* Address */}
                    <td className="px-4 py-4 text-sm text-slate-500 max-w-xs truncate" title={store.address}>
                      {store.address}
                    </td>

                    {/* Store Owner */}
                    <td className="px-4 py-4 text-sm text-slate-700 font-semibold">
                      <div>{store.ownerName}</div>
                      <div className="text-xs text-slate-400 font-normal">{store.ownerEmail}</div>
                    </td>

                    {/* Overall Rating */}
                    <td className="px-4 py-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <StarRating rating={store.overallRating} readOnly size="sm" />
                        <span className="text-xs text-slate-400 font-medium">
                          ({store.totalRatings} rating{store.totalRatings !== 1 ? 's' : ''})
                        </span>
                      </div>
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

export default ManageStoresPage;
