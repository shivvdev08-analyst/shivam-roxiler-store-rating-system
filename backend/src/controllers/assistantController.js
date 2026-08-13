const prisma = require('../utils/prisma');
const tools = require('../services/assistantTools');
const { generateAIResponse } = require('../services/aiService');
const bcrypt = require('bcryptjs');

const chat = async (req, res) => {
  try {
    const { message } = req.body;
    const { userId, role } = req.user;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ message: 'Message text is required.' });
    }

    const query = message.trim().toLowerCase();

    // Verify Role Authorization
    if (!['ADMIN', 'STORE_OWNER'].includes(role)) {
      return res.status(403).json({
        reply: 'The AI Assistant is currently available for Admins and Store Owners to inspect platform statistics.'
      });
    }

    // Role-specific Data Fetching & Authorization Scoping
    let contextData = {};
    let storeOwnerStoreId = null;

    if (role === 'STORE_OWNER') {
      const store = await prisma.store.findUnique({ where: { ownerId: userId } });
      if (!store) {
        return res.status(200).json({
          reply: 'You do not have a registered store profile assigned to your Store Owner account yet.'
        });
      }
      storeOwnerStoreId = store.id;

      // Prevent Store Owner from querying global user/store admin data
      if (
        query.includes('all users') ||
        query.includes('how many users') ||
        query.includes('other store') ||
        query.includes('system stats')
      ) {
        return res.status(200).json({
          reply: '🔒 **Access Control Notice**: As a Store Owner, you can access analytics strictly for your assigned store.'
        });
      }
    }

    // Gather Relevant Context based on Query Intent
    if (role === 'ADMIN') {
      if (query.includes('user') || query.includes('how many users')) {
        contextData.users = await tools.getUsers();
        contextData.stats = await tools.getDashboardStats();
      } else if (query.includes('store') || query.includes('highest') || query.includes('top')) {
        contextData.stores = await tools.getStores();
        contextData.topStores = await tools.getTopRatedStores(3);
      } else if (query.includes('rating') || query.includes('recent')) {
        contextData.recentRatings = await tools.getRecentRatings(5);
        contextData.stats = await tools.getDashboardStats();
      } else {
        contextData.stats = await tools.getDashboardStats();
        contextData.topStores = await tools.getTopRatedStores(3);
      }
    } else if (role === 'STORE_OWNER') {
      contextData.storeStats = await tools.getStoreStats(storeOwnerStoreId);
      contextData.recentRatings = await tools.getRecentRatings(5, storeOwnerStoreId);
    }

    // Attempt AI Generation or Fallback to Clean Structured Data Answer
    const aiResult = await generateAIResponse(message, contextData, role);

    if (aiResult.message) {
      return res.status(200).json({ reply: aiResult.message });
    }

    // Structured Intelligent Intent Router
    let reply = '';
    let actionRequired = null;

    if (role === 'ADMIN') {
      if (query.includes('user count') || query.includes('how many users')) {
        reply = `📊 **Platform User Statistics**:\n- **Total Registered Users**: ${contextData.stats.totalUsers}\n- Admins, Normal Users, and Store Owners are active.`;
      } else if (query.includes('store count') || query.includes('how many stores')) {
        reply = `🏪 **Platform Store Catalog**:\n- **Total Stores Registered**: ${contextData.stats.totalStores}\n- All stores support user rating submissions (1–5 Stars).`;
      } else if (query.includes('rating count') || query.includes('how many ratings')) {
        reply = `⭐ **Rating Submission Overview**:\n- **Total Ratings Submitted**: ${contextData.stats.totalRatings}\n- Ratings are submitted by normal users.`;
      } else if (query.includes('highest') || query.includes('top rated')) {
        const topList = (contextData.topStores || [])
          .map(s => `- **${s.name}**: ⭐ ${s.overallRating}/5 (${s.totalRatings} ratings)`)
          .join('\n');
        reply = `🏆 **Top Rated Stores**:\n${topList || 'No stores rated yet.'}`;
      } else if (query.includes('recent rating') || query.includes('show ratings')) {
        const ratingList = (contextData.recentRatings || [])
          .map(r => `- **${r.userName}** rated **${r.storeName}**: ⭐ ${r.rating}/5`)
          .join('\n');
        reply = `🕒 **Recent Submitted Ratings**:\n${ratingList || 'No recent ratings.'}`;
      } else {
        reply = `💡 **System Summary**:\n- **Total Users**: ${contextData.stats.totalUsers}\n- **Total Stores**: ${contextData.stats.totalStores}\n- **Total Ratings**: ${contextData.stats.totalRatings}\n\nYou can ask about specific user roles, store ratings, or top rated stores!`;
      }
    } else if (role === 'STORE_OWNER') {
      const stats = contextData.storeStats;
      if (query.includes('average rating') || query.includes('score')) {
        reply = `⭐ **Store Rating Performance**:\n- **Store Name**: ${stats.name}\n- **Average Rating**: **${stats.averageRating} / 5.0**\n- **Total Ratings**: ${stats.totalRatings} user reviews`;
      } else if (query.includes('distribution') || query.includes('breakdown')) {
        const dist = stats.distribution;
        reply = `📊 **Rating Breakdown for "${stats.name}"**:\n- 5 Stars: ${dist[5]}\n- 4 Stars: ${dist[4]}\n- 3 Stars: ${dist[3]}\n- 2 Stars: ${dist[2]}\n- 1 Star: ${dist[1]}`;
      } else {
        reply = `🏬 **Store Analytics Summary**:\n- **Store Name**: ${stats.name}\n- **Average Rating**: ${stats.averageRating} / 5.0\n- **Total Reviews**: ${stats.totalRatings}`;
      }
    }

    return res.status(200).json({ reply, actionRequired });
  } catch (error) {
    console.error('Error in assistant chat controller:', error);
    return res.status(500).json({ message: 'Internal server error processing AI assistant query.' });
  }
};

const confirmAction = async (req, res) => {
  try {
    const { actionType, params } = req.body;
    const { role } = req.user;

    if (role !== 'ADMIN') {
      return res.status(403).json({ message: 'Only administrators can confirm system-wide actions.' });
    }

    if (actionType === 'CREATE_STORE') {
      const { name, email, address, ownerId } = params;
      const store = await prisma.store.create({
        data: {
          name,
          email,
          address,
          ownerId: parseInt(ownerId)
        }
      });
      return res.status(200).json({ message: `Store "${store.name}" created successfully!`, store });
    }

    return res.status(400).json({ message: 'Unknown action type.' });
  } catch (error) {
    console.error('Error confirming assistant action:', error);
    return res.status(500).json({ message: error.message || 'Failed to execute confirmed action.' });
  }
};

module.exports = {
  chat,
  confirmAction
};
