import express from 'express';
import { register, login, refreshToken } from '../controllers/authController.js';
import { validateRegister, validateLogin, validateRefreshToken } from '../utils/validators.js';

const router = express.Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/refresh-token', validateRefreshToken, refreshToken);

export default router;
