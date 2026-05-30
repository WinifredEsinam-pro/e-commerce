import express from 'express';
import { signUp, login, getAllusers, getUserById } from '../controller/userController.js';

const router = express.Router();

router.post('/signup', signUp);
router.post('/login', login);
router.get('/', getAllusers);
router.get('/:id', getUserById);

export default router;