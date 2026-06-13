const prisma = require('../prisma');

// @desc    Get analytics for a specific URL
// @route   GET /api/analytics/:urlId
// @access  Private
const getUrlAnalytics = async (req, res) => {
  const { urlId } = req.params;
  const userId = req.user.id;

  try {
    const url = await prisma.url.findFirst({
      where: { id: urlId, userId },
      include: {
        visits: {
          orderBy: { timestamp: 'desc' },
        },
      },
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found or unauthorized' });
    }

    // Process analytics data
    const visits = url.visits;
    const totalClicks = url.clicks;
    
    // Group by date for trends
    const dailyClicks = {};
    const browsers = {};
    const devices = {};
    const os = {};

    visits.forEach((visit) => {
      // Date grouping
      const date = visit.timestamp.toISOString().split('T')[0];
      dailyClicks[date] = (dailyClicks[date] || 0) + 1;

      // Browser grouping
      const browser = visit.browser || 'Unknown';
      browsers[browser] = (browsers[browser] || 0) + 1;

      // Device grouping
      const device = visit.deviceType || 'Unknown';
      devices[device] = (devices[device] || 0) + 1;

      // OS grouping
      const operatingSystem = visit.operatingSystem || 'Unknown';
      os[operatingSystem] = (os[operatingSystem] || 0) + 1;
    });

    res.json({
      totalClicks,
      lastVisited: visits.length > 0 ? visits[0].timestamp : null,
      recentVisits: visits.slice(0, 10), // Top 10 recent
      trends: Object.keys(dailyClicks).map(date => ({ date, clicks: dailyClicks[date] })).reverse(),
      browsers: Object.keys(browsers).map(name => ({ name, count: browsers[name] })),
      devices: Object.keys(devices).map(name => ({ name, count: devices[name] })),
      os: Object.keys(os).map(name => ({ name, count: os[name] })),
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getUrlAnalytics,
};
