import express from 'express';
import { registerUser, getUsers, updateUser, getUserById, deleteUser, loginUser, verifyOtpAndCreateUser, resendOtp} from '../controllers/userController.js';
import registerUserValidation from '../requests/user/registerUserValidation.js';
import { validateRequest } from '../middlewares/validationHandler.js';
import upload from '../middlewares/upload.js';

const router = express.Router();

router.post('/register', upload.single('image'), registerUserValidation, validateRequest, registerUser);
router.post('/update/:id', upload.single('image'), updateUser);
router.get('/getUsers', getUsers);
router.get('/:id', getUserById);
router.delete('/delete/:id', deleteUser);
router.post('/login', loginUser);
router.post('/otp',verifyOtpAndCreateUser)
router.post('/resend-otp',resendOtp);

export default router;
