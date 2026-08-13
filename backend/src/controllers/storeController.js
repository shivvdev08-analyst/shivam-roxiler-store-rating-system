const prisma = require('../utils/prisma');
const { validateRating } = require('../utils/validation');

// Get Stores with overall rating and current user's submitted rating
const getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'asc' } = req.query;
    const currentUserId = req.user ? req.user.userId : null;

    const where = {};
    if (search && search.trim() !== '') {
      const searchTerm = search.trim();
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { address: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    const stores = await prisma.store.findMany({
      where,
      include: {
        ratings: {
          select: {
            id: true,
            rating: true,
            userId: true
          }
        }
      }
    });

    let formattedStores = stores.map(store => {
      const ratings = store.ratings || [];
      const count = ratings.length;
      const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
      const overallRating = count > 0 ? parseFloat((sum / count).toFixed(1)) : 0;

      let userRating = null;
      if (currentUserId) {
        const userRatingObj = ratings.find(r => r.userId === currentUserId);
        if (userRatingObj) {
          userRating = userRatingObj.rating;
        }
      }

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        overallRating,
        totalRatings: count,
        userSubmittedRating: userRating,
        createdAt: store.createdAt
      };
    });

    // Handle sorting
    const orderMultiplier = sortOrder.toLowerCase() === 'desc' ? -1 : 1;
    formattedStores.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (valA === undefined) valA = '';
      if (valB === undefined) valB = '';

      if (typeof valA === 'string') {
        return valA.localeCompare(valB) * orderMultiplier;
      }
      return (valA - valB) * orderMultiplier;
    });

    return res.status(200).json({ stores: formattedStores });
  } catch (error) {
    console.error('Error in getStores:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get single store details
const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;
    const storeId = parseInt(id);
    const currentUserId = req.user ? req.user.userId : null;

    if (isNaN(storeId)) {
      return res.status(400).json({ message: 'Invalid store ID' });
    }

    const store = await prisma.store.findUnique({
      where: { id: storeId },
      include: {
        owner: {
          select: {
            name: true,
            email: true
          }
        },
        ratings: {
          select: {
            id: true,
            rating: true,
            userId: true,
            createdAt: true,
            user: {
              select: {
                name: true
              }
            }
          }
        }
      }
    });

    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const ratings = store.ratings || [];
    const count = ratings.length;
    const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
    const overallRating = count > 0 ? parseFloat((sum / count).toFixed(1)) : 0;

    let userSubmittedRating = null;
    if (currentUserId) {
      const userRatingObj = ratings.find(r => r.userId === currentUserId);
      if (userRatingObj) {
        userSubmittedRating = userRatingObj.rating;
      }
    }

    return res.status(200).json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerName: store.owner ? store.owner.name : 'Unassigned',
        overallRating,
        totalRatings: count,
        userSubmittedRating,
        createdAt: store.createdAt
      }
    });
  } catch (error) {
    console.error('Error in getStoreById:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Submit Rating (1 to 5)
const submitRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.userId;

    const parsedStoreId = parseInt(storeId);
    if (isNaN(parsedStoreId)) {
      return res.status(400).json({ message: 'Invalid store ID' });
    }

    if (!validateRating(rating)) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5.' });
    }

    const store = await prisma.store.findUnique({
      where: { id: parsedStoreId }
    });

    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Check if user already submitted a rating for this store
    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId: parsedStoreId
        }
      }
    });

    if (existingRating) {
      return res.status(409).json({ message: 'You have already rated this store. Use modify rating endpoint to update your rating.' });
    }

    const newRating = await prisma.rating.create({
      data: {
        rating: parseInt(rating),
        userId,
        storeId: parsedStoreId
      }
    });

    return res.status(201).json({
      message: 'Rating submitted successfully',
      rating: newRating
    });
  } catch (error) {
    console.error('Error in submitRating:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Modify Existing Rating
const modifyRating = async (req, res) => {
  try {
    const { storeId } = req.params;
    const { rating } = req.body;
    const userId = req.user.userId;

    const parsedStoreId = parseInt(storeId);
    if (isNaN(parsedStoreId)) {
      return res.status(400).json({ message: 'Invalid store ID' });
    }

    if (!validateRating(rating)) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5.' });
    }

    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId: parsedStoreId
        }
      }
    });

    if (!existingRating) {
      return res.status(404).json({ message: 'No existing rating found for this store to modify.' });
    }

    const updatedRating = await prisma.rating.update({
      where: {
        id: existingRating.id
      },
      data: {
        rating: parseInt(rating)
      }
    });

    return res.status(200).json({
      message: 'Rating updated successfully',
      rating: updatedRating
    });
  } catch (error) {
    console.error('Error in modifyRating:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getStores,
  getStoreById,
  submitRating,
  modifyRating
};
