const prisma = require('../utils/prisma');

// Store Owner Dashboard
const getDashboard = async (req, res) => {
  try {
    const userId = req.user.userId;

    const store = await prisma.store.findUnique({
      where: { ownerId: userId },
      include: {
        ratings: {
          select: {
            rating: true
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({ message: 'No store found registered under this Store Owner.' });
    }

    const ratings = store.ratings || [];
    const totalRatings = ratings.length;
    const ratingSum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    const averageRating = totalRatings > 0 ? parseFloat((ratingSum / totalRatings).toFixed(1)) : 0;

    return res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        totalRatings,
        createdAt: store.createdAt
      }
    });
  } catch (error) {
    console.error('Error in owner getDashboard:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Users who submitted ratings for owner's store
const getStoreRatings = async (req, res) => {
  try {
    const userId = req.user.userId;

    const store = await prisma.store.findUnique({
      where: { ownerId: userId }
    });

    if (!store) {
      return res.status(404).json({ message: 'No store found registered under this Store Owner.' });
    }

    const ratings = await prisma.rating.findMany({
      where: { storeId: store.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            address: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    const formattedRatings = ratings.map(r => ({
      id: r.id,
      rating: r.rating,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      user: {
        id: r.user.id,
        name: r.user.name,
        email: r.user.email,
        address: r.user.address
      }
    }));

    return res.status(200).json({
      storeName: store.name,
      ratings: formattedRatings
    });
  } catch (error) {
    console.error('Error in owner getStoreRatings:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getDashboard,
  getStoreRatings
};
