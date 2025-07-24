import { body } from 'express-validator';

const postAdValidation = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters')
    .isString().withMessage('Must be a string'),

  body('price')
    .notEmpty().withMessage('Price is required')
    .isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),

  body('description')
  .notEmpty().withMessage('Description is required')
  .isString().withMessage('Must be a string'),
  
  body('features')
  .notEmpty().withMessage('Features is required')
  .isString().withMessage('Must be a string'),

  body('start_date')
  .notEmpty().withMessage('Start date is required')
  .isISO8601().toDate().withMessage('Invalid birth date'),

  body('end_date')
  .notEmpty().withMessage('End date is required')
  .isISO8601().toDate().withMessage('Invalid birth date'),

  body('category')
  .notEmpty().withMessage('Category is required')
  .isString().withMessage('Must be a string'),

  body('city_area')
  .notEmpty().withMessage('City area is required')
  .isString().withMessage('Must be a string'),

];

export default postAdValidation;
