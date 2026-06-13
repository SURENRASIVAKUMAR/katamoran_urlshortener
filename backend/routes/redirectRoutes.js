const express = require('express');
const router = express.Router();
const { redirectUrl } = require('../controllers/redirectController');

router.get('/:shortCode', redirectUrl);

module.exports = router;
