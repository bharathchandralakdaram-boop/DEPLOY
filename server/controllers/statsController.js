const { getComplaintsData } = require('../data/complaints');

/**
 * @desc    Get dynamic campus complaint statistics
 * @route   GET /api/stats
 */
const getStats = (req, res, next) => {
  try {
    const list = getComplaintsData();
    const total = list.length;

    const pending = list.filter(c => c.status === 'Pending' || c.status === 'Submitted').length;
    const inProgress = list.filter(c => c.status === 'In Progress').length;
    const resolved = list.filter(c => c.status === 'Resolved').length;
    const critical = list.filter(c => c.priority === 'Critical').length;
    
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    // Breakdown by Category
    const byCategory = {};
    list.forEach(c => {
      byCategory[c.category] = (byCategory[c.category] || 0) + 1;
    });

    // Breakdown by Priority
    const byPriority = {};
    list.forEach(c => {
      byPriority[c.priority] = (byPriority[c.priority] || 0) + 1;
    });

    res.status(200).json({
      success: true,
      data: {
        total,
        pending,
        inProgress,
        resolved,
        critical,
        resolutionRate,
        byCategory,
        byPriority
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStats
};
