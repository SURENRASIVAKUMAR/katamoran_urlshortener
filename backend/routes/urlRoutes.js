const express = require('express');
const router = express.Router();
const { createUrl, getUrls, getUrl, updateUrl, deleteUrl } = require('../controllers/urlController');
const { protect } = require('../middleware/authMiddleware');
const { createUrlValidation, updateUrlValidation, validate } = require('../validators/urlValidator');

router.route('/')
  .post(protect, createUrlValidation, validate, createUrl)
  .get(protect, getUrls);

router.route('/:id')
  .get(protect, getUrl)
  .put(protect, updateUrlValidation, validate, updateUrl)
  .delete(protect, deleteUrl);

module.exports = router;
