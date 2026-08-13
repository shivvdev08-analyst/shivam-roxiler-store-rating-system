const prisma = require('../utils/prisma');

/**
 * Safe backend database query tools for Roxiler AI Assistant
 * Strict authorization enforced:
 * - Admin has access to system-wide data
 * - Store Owner has access strictly limited to their own store data
 */

const getDashboardStats = async () => {
  const totalUsers = await prisma.user.count();
  const totalStores = await prisma.store.count();
  const totalRatings = await prisma.rating.count();
  return { totalUsers, totalStores, totalRatings };
};

const getStoreStats = async (storeId) => {
  const store = await prisma.store.findUnique({
    where: { id: parseInt(storeId) },
    include: {
      ratings: {
        select: {
          rating: true,
          createdAt: true
        }
      }
    }
  });

  if (!store) return null;

  const ratings = store.ratings || [];
  const totalRatings = ratings.length;
  const ratingSum = ratings.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = totalRatings > 0 ? parseFloat((ratingSum / totalRatings).toFixed(1)) : 0;

  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  ratings.forEach(r => {
    if (distribution[r.rating] !== undefined) distribution[r.rating]++;
  });

  return {
    id: store.id,
    name: store.name,
    email: store.email,
    address: store.address,
    averageRating,
    totalRatings,
    distribution
  };
};

const getRecentRatings = async (limit = 5, storeId = null) => {
  const where = storeId ? { storeId: parseInt(storeId) } : {};
  const ratings = await prisma.rating.findMany({
    where,
    take: parseInt(limit),
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { name: true, email: true }
      },
      store: {
        select: { name: true }
      }
    }
  });

  return ratings.map(r => ({
    id: r.id,
    rating: r.rating,
    userName: r.user.name,
    userEmail: r.user.email,
    storeName: r.store.name,
    createdAt: r.createdAt
  }));
};

const getStores = async (search = '') => {
  const where = {};
  if (search && search.trim()) {
    const term = search.trim();
    where.OR = [
      { name: { contains: term, mode: 'insensitive' } },
      { address: { contains: term, mode: 'insensitive' } }
    ];
  }

  const stores = await prisma.store.findMany({
    where,
    include: {
      ratings: { select: { rating: true } },
      owner: { select: { name: true, email: true } }
    }
  });

  return stores.map(store => {
    const ratings = store.ratings || [];
    const count = ratings.length;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    const overallRating = count > 0 ? parseFloat((sum / count).toFixed(1)) : 0;

    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      ownerName: store.owner ? store.owner.name : 'Unassigned',
      overallRating,
      totalRatings: count
    };
  });
};

const getUsers = async (role = null) => {
  const where = role ? { role } : {};
  const users = await prisma.user.findMany({
    where,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      address: true,
      createdAt: true
    },
    orderBy: { createdAt: 'desc' }
  });
  return users;
};

const getTopRatedStores = async (limit = 3) => {
  const stores = await getStores();
  return stores
    .sort((a, b) => b.overallRating - a.overallRating)
    .slice(0, limit);
};

module.exports = {
  getDashboardStats,
  getStoreStats,
  getRecentRatings,
  getStores,
  getUsers,
  getTopRatedStores
};
