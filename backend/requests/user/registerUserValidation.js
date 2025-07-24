import { body } from 'express-validator';

const registerUserValidation = [
  body('name')
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters')
    .isString().withMessage('Must be a string'),

  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Email must be valid'),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 6 characters')
    .matches(/[A-Z]/).withMessage('Must contain uppercase')
    .matches(/[0-9]/).withMessage('Must contain a number')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Must contain at least one special character'),
  
  body('confirm_password')
    .notEmpty().withMessage('Confirm Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 6 characters')
    .matches(/[A-Z]/).withMessage('Must contain uppercase')
    .matches(/[0-9]/).withMessage('Must contain a number')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Must contain at least one special character')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  body('contact_number')
    .notEmpty().withMessage('Contact number is required')
    .isMobilePhone().withMessage('Invalid phone number'),

  body('security_question')
    .notEmpty().withMessage('Security question is required')
    .isString().withMessage('Must be a string'),

  body('security_answer')
    .notEmpty().withMessage('Security answer is required')
    .isString().withMessage('Must be a string'),

  body('user_name')
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),

//   body('otp')
//     .notEmpty().withMessage('OTP is required')
//     .isNumeric().withMessage('OTP must be numeric'),

  body('birth_date')
    .notEmpty().withMessage('Birth date is required')
    .isISO8601().toDate().withMessage('Invalid birth date'),
];

export default registerUserValidation;
