const prisma = require('../prisma');

// @desc    Redirect to original URL and track visit
// @route   GET /:shortCode
// @access  Public
const redirectUrl = async (req, res) => {
  const { shortCode } = req.params;

  try {
    const url = await prisma.url.findUnique({
      where: { shortCode },
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Check expiry
    if (url.expiryDate && new Date(url.expiryDate) < new Date()) {
      return res.status(410).json({ error: 'URL has expired' });
    }

    // Update clicks
    await prisma.url.update({
      where: { id: url.id },
      data: { clicks: { increment: 1 } },
    });

    // Parse User-Agent for basic tracking (In a real app, use a lib like useragent to parse properly)
    const userAgent = req.headers['user-agent'] || '';
    let browser = 'Unknown';
    if (userAgent.includes('Firefox')) browser = 'Firefox';
    else if (userAgent.includes('Chrome')) browser = 'Chrome';
    else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) browser = 'Safari';
    else if (userAgent.includes('Edge')) browser = 'Edge';

    let os = 'Unknown';
    if (userAgent.includes('Windows')) os = 'Windows';
    else if (userAgent.includes('Mac OS')) os = 'Mac OS';
    else if (userAgent.includes('Linux')) os = 'Linux';
    else if (userAgent.includes('Android')) os = 'Android';
    else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) os = 'iOS';

    let deviceType = 'Desktop';
    if (/Mobi|Android/i.test(userAgent)) deviceType = 'Mobile';
    if (/Tablet|iPad/i.test(userAgent)) deviceType = 'Tablet';

    // Track visit
    await prisma.visit.create({
      data: {
        urlId: url.id,
        ipAddress: req.ip || req.headers['x-forwarded-for'],
        browser,
        operatingSystem: os,
        deviceType,
      },
    });

    // Redirect
    res.redirect(url.originalUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  redirectUrl,
};
