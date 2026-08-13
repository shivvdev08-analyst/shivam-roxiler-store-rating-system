import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import PageHeader from '../components/ui/PageHeader';
import SearchBar from '../components/ui/SearchBar';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Notification from '../components/Notification';
import SortableHeader from '../components/SortableHeader';
import StarRating from '../components/StarRating';
import EmptyState from '../components/ui/EmptyState';
import { TableRowSkeleton } from '../components/ui/LoadingSkeleton';
import { Filter, UserPlus, Eye, Users, RefreshCw } from 'lucide-react';

const ManageUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & Sorting state
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, sortBy, sortOrder]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (roleFilter) params.append('role', roleFilter);
      if (sortBy) params.append('sortBy', sortBy);
      if (sortOrder) params.append('sortOrder', sortOrder);

      const res = await api.get(`/admin/users?${params.toString()}`);
      setUsers(res.data.users);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.response?.data?.message || 'Failed to fetch user directory.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleReset = () => {
    setSearch('');
    setRoleFilter('');
    setSortBy('createdAt');
    setSortOrder('desc');
  };

  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
  };

  // Role Badge Mapping
  const getBadgeVariant = (role) => {
    if (role === 'ADMIN') return 'admin';
    if (role === 'STORE_OWNER') return 'owner';
    return 'user';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Page Header */}
      <PageHeader
        icon={Users}
        badgeText="User Directory"
        badgeVariant="primary"
        title="User Management"
        subtitle="Filter, search, sort, and inspect profiles across Admin, Normal Users, and Store Owners"
      >
        <Link to="/admin/add-user">
          <Button variant="primary" size="sm" icon={UserPlus}>
            Add New User
          </Button>
        </Link>
      </PageHeader>

      <Notification message={error} type="error" onClose={() => setError('')} />

      {/* Filter and Search Controls Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200/80 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        
        <SearchBar
          value={search}
          onChange={setSearch}
          onSubmit={handleSearchSubmit}
          onClear={() => {
            setSearch('');
            fetchUsers();
          }}
          placeholder="Search by Name, Email, or Address..."
          className="max-w-xl"
        />

        <div className="flex items-center space-x-3 w-full md:w-auto">
          {/* Role Filter Dropdown */}
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <Filter className="h-4 w-4 text-slate-400" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="border border-slate-300 rounded-xl px-3 py-2 text-xs bg-white text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs w-full md:w-auto cursor-pointer"
            >
              <option value="">All Roles</option>
              <option value="ADMIN">ADMIN</option>
              <option value="USER">NORMAL USER</option>
              <option value="STORE_OWNER">STORE OWNER</option>
            </select>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            title="Refresh List"
            className="p-2 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        {loading ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Name</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Email</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Address</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Role</th>
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-500 uppercase">Store Rating</th>
                  <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                <TableRowSkeleton columns={6} />
                <TableRowSkeleton columns={6} />
                <TableRowSkeleton columns={6} />
                <TableRowSkeleton columns={6} />
              </tbody>
            </table>
          </div>
        ) : users.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No users match your criteria"
            description="Try adjusting your search keywords or clearing your role filter."
            actionLabel="Reset Search & Filters"
            onAction={handleReset}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <SortableHeader
                    label="Name"
                    field="name"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <SortableHeader
                    label="Email"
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
                  <SortableHeader
                    label="Role"
                    field="role"
                    currentSortBy={sortBy}
                    currentSortOrder={sortOrder}
                    onSort={handleSort}
                  />
                  <th className="px-4 py-3.5 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Store Rating / Details
                  </th>
                  <th className="px-4 py-3.5 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                    
                    {/* Name */}
                    <td className="px-4 py-4 text-sm font-bold text-slate-900">
                      {user.name}
                    </td>

                    {/* Email */}
                    <td className="px-4 py-4 text-sm text-slate-600 font-medium">
                      {user.email}
                    </td>

                    {/* Address */}
                    <td className="px-4 py-4 text-sm text-slate-500 max-w-xs truncate" title={user.address}>
                      {user.address}
                    </td>

                    {/* Role */}
                    <td className="px-4 py-4 text-sm">
                      <Badge variant={getBadgeVariant(user.role)}>
                        {user.role === 'STORE_OWNER' ? 'Store Owner' : user.role}
                      </Badge>
                    </td>

                    {/* Store Rating (If Store Owner) */}
                    <td className="px-4 py-4 text-sm text-slate-600">
                      {user.role === 'STORE_OWNER' ? (
                        user.storeName ? (
                          <div>
                            <div className="font-bold text-xs text-slate-800">{user.storeName}</div>
                            <StarRating rating={user.storeRating || 0} readOnly size="xs" />
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">No store assigned</span>
                        )
                      ) : (
                        <span className="text-xs text-slate-300">—</span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4 text-sm text-right">
                      <Link to={`/admin/users/${user.id}`}>
                        <Button variant="outline" size="xs" icon={Eye}>
                          Details
                        </Button>
                      </Link>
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

export default ManageUsersPage;
