const bcrypt = require('bcryptjs');
const prisma = require('../utils/prisma');
const {
  validateEmail,
  validateName,
  validateAddress,
  validatePassword
} = require('../utils/validation');

// Dashboard metrics
const getDashboard = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();

    return res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings
    });
  } catch (error) {
    console.error('Error in getDashboard:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Users Listing with Search, Filters, and Sorting
const getUsers = async (req, res) => {
  try {
    const { search, role, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    const validSortFields = ['name', 'email', 'address', 'role', 'createdAt'];
    const actualSortBy = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const actualSortOrder = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';

    const where = {};

    if (role && ['ADMIN', 'USER', 'STORE_OWNER'].includes(role.toUpperCase())) {
      where.role = role.toUpperCase();
    }

    if (search && search.trim() !== '') {
      const searchTerm = search.trim();
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { email: { contains: searchTerm, mode: 'insensitive' } },
        { address: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    const users = await prisma.user.findMany({
      where,
      orderBy: {
        [actualSortBy]: actualSortOrder
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        ownedStore: {
          select: {
            id: true,
            name: true,
            ratings: {
              select: {
                rating: true
              }
            }
          }
        }
      }
    });

    // Format output and calculate store owner rating if applicable
    const formattedUsers = users.map(user => {
      let storeRating = null;
      if (user.role === 'STORE_OWNER' && user.ownedStore) {
        const ratings = user.ownedStore.ratings || [];
        if (ratings.length > 0) {
          const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
          storeRating = parseFloat((sum / ratings.length).toFixed(1));
        } else {
          storeRating = 0;
        }
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
        createdAt: user.createdAt,
        storeName: user.ownedStore ? user.ownedStore.name : null,
        storeRating
      };
    });

    return res.status(200).json({ users: formattedUsers });
  } catch (error) {
    console.error('Error in getUsers:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create User (Admin, Normal User, or Store Owner)
const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const errors = {};
    if (!validateName(name)) errors.name = 'Name must be between 20 and 60 characters.';
    if (!validateEmail(email)) errors.email = 'Valid email is required.';
    if (!validatePassword(password)) errors.password = 'Password must be 8-16 characters, 1 uppercase, 1 special character.';
    if (!validateAddress(address)) errors.address = 'Address is required (max 400 chars).';
    if (!role || !['ADMIN', 'USER', 'STORE_OWNER'].includes(role)) {
      errors.role = 'Role must be ADMIN, USER, or STORE_OWNER.';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        address: address.trim(),
        role
      },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true
      }
    });

    return res.status(201).json({
      message: 'User created successfully',
      user
    });
  } catch (error) {
    console.error('Error in createUser:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Get Single User Details by ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = parseInt(id);

    if (isNaN(userId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        createdAt: true,
        ownedStore: {
          select: {
            id: true,
            name: true,
            email: true,
            address: true,
            ratings: {
              select: {
                id: true,
                rating: true,
                createdAt: true,
                user: {
                  select: {
                    name: true,
                    email: true
                  }
                }
              }
            }
          }
        },
        ratings: {
          select: {
            id: true,
            rating: true,
            createdAt: true,
            store: {
              select: {
                id: true,
                name: true
              }
            }
          }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    let storeDetails = null;
    if (user.role === 'STORE_OWNER' && user.ownedStore) {
      const ratings = user.ownedStore.ratings || [];
      const totalRatingsCount = ratings.length;
      const avgRating = totalRatingsCount > 0
        ? parseFloat((ratings.reduce((acc, curr) => acc + curr.rating, 0) / totalRatingsCount).toFixed(1))
        : 0;

      storeDetails = {
        id: user.ownedStore.id,
        name: user.ownedStore.name,
        email: user.ownedStore.email,
        address: user.ownedStore.address,
        averageRating: avgRating,
        totalRatingsCount,
        ratings: user.ownedStore.ratings
      };
    }

    return res.status(200).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
        createdAt: user.createdAt,
        submittedRatings: user.ratings,
        storeDetails
      }
    });
  } catch (error) {
    console.error('Error in getUserById:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Admin Store Listing with Search, Filters, and Asc/Desc Sorting
const getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', sortOrder = 'asc' } = req.query;

    const where = {};
    if (search && search.trim() !== '') {
      const searchTerm = search.trim();
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { email: { contains: searchTerm, mode: 'insensitive' } },
        { address: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    const stores = await prisma.store.findMany({
      where,
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        ratings: {
          select: {
            rating: true
          }
        }
      }
    });

    // Compute overall rating for each store
    let formattedStores = stores.map(store => {
      const ratings = store.ratings || [];
      const count = ratings.length;
      const sum = ratings.reduce((acc, curr) => acc + curr.rating, 0);
      const overallRating = count > 0 ? parseFloat((sum / count).toFixed(1)) : 0;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
        ownerName: store.owner ? store.owner.name : 'Unassigned',
        ownerEmail: store.owner ? store.owner.email : 'N/A',
        overallRating,
        totalRatings: count,
        createdAt: store.createdAt
      };
    });

    // In-memory sorting (especially for overallRating which is calculated)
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
    console.error('Error in getStores (Admin):', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Create Store by Admin
const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    const errors = {};
    if (!name || name.trim() === '') errors.name = 'Store name is required.';
    if (!validateEmail(email)) errors.email = 'Valid email is required.';
    if (!validateAddress(address)) errors.address = 'Valid address is required (max 400 chars).';
    if (!ownerId || isNaN(parseInt(ownerId))) errors.ownerId = 'Valid Store Owner ID is required.';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    const parsedOwnerId = parseInt(ownerId);

    // Verify owner exists and has role STORE_OWNER
    const owner = await prisma.user.findUnique({
      where: { id: parsedOwnerId }
    });

    if (!owner) {
      return res.status(404).json({ message: 'Store owner user not found.' });
    }

    if (owner.role !== 'STORE_OWNER') {
      return res.status(400).json({ message: 'Selected user does not have STORE_OWNER role.' });
    }

    // Check if this store owner already owns a store (1-to-1 constraint)
    const existingOwnedStore = await prisma.store.findUnique({
      where: { ownerId: parsedOwnerId }
    });

    if (existingOwnedStore) {
      return res.status(409).json({ message: 'This Store Owner already owns a store. Each Store Owner can only own one store.' });
    }

    // Check if store email is unique
    const existingStoreEmail = await prisma.store.findUnique({
      where: { email: email.toLowerCase().trim() }
    });

    if (existingStoreEmail) {
      return res.status(409).json({ message: 'Store with this email already exists.' });
    }

    const store = await prisma.store.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        address: address.trim(),
        ownerId: parsedOwnerId
      },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    return res.status(201).json({
      message: 'Store created successfully',
      store
    });
  } catch (error) {
    console.error('Error in createStore:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getDashboard,
  getUsers,
  createUser,
  getUserById,
  getStores,
  createStore
};
