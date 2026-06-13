const prisma = require('../prisma');
const { nanoid } = require('nanoid');

// @desc    Create a new short URL
// @route   POST /api/urls
// @access  Private
const createUrl = async (req, res) => {
  const { originalUrl, customAlias, expiryDate } = req.body;
  const userId = req.user.id;

  try {
    let shortCode = customAlias;

    if (customAlias) {
      const existingAlias = await prisma.url.findUnique({
        where: { shortCode: customAlias },
      });
      if (existingAlias) {
        return res.status(400).json({ error: 'Custom alias is already in use' });
      }
    } else {
      let isUnique = false;
      while (!isUnique) {
        shortCode = nanoid(8);
        const existing = await prisma.url.findUnique({
          where: { shortCode },
        });
        if (!existing) isUnique = true;
      }
    }

    const newUrl = await prisma.url.create({
      data: {
        userId,
        originalUrl,
        shortCode,
        customAlias: customAlias || null,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
      },
    });

    res.status(201).json(newUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get all URLs for a user
// @route   GET /api/urls
// @access  Private
const getUrls = async (req, res) => {
  const userId = req.user.id;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  try {
    const urls = await prisma.url.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    });

    const total = await prisma.url.count({ where: { userId } });

    res.json({
      urls,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get single URL
// @route   GET /api/urls/:id
// @access  Private
const getUrl = async (req, res) => {
  try {
    const url = await prisma.url.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.json(url);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Update a URL
// @route   PUT /api/urls/:id
// @access  Private
const updateUrl = async (req, res) => {
  const { originalUrl } = req.body;

  try {
    const url = await prisma.url.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    const updatedUrl = await prisma.url.update({
      where: { id: req.params.id },
      data: { originalUrl },
    });

    res.json(updatedUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Delete a URL
// @route   DELETE /api/urls/:id
// @access  Private
const deleteUrl = async (req, res) => {
  try {
    const url = await prisma.url.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });

    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    await prisma.url.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'URL removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createUrl,
  getUrls,
  getUrl,
  updateUrl,
  deleteUrl,
};
