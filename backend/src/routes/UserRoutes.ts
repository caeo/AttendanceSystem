import { Router } from 'express';
import auth from '../middlewares/auth';
import UserController from '../controllers/UserController';

const router = Router();

router.get('/me', auth, UserController.me);

export default router;
