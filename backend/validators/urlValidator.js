const { body, validationResult } = require('express-validator');

const createUrlValidation = [
  body('originalUrl').isURL().withMessage('Please provide a valid URL'),
  body('customAlias')
    .optional()
    .isLength({ min: 3, max: 20 })
    .withMessage('Custom alias must be between 3 and 20 characters')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Custom alias can only contain letters, numbers, dashes, and underscores'),
];

const updateUrlValidation = [
  body('originalUrl').isURL().withMessage('Please provide a valid URL'),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  createUrlValidation,
  updateUrlValidation,
  validate,
};
