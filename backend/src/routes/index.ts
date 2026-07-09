import { Router } from 'express';
import authRoutes from './AuthRoutes';
import userRoutes from './UserRoutes';

const routes = Router();

// router.use('rota', controller)
routes.use('/auth', authRoutes);
routes.use(userRoutes);

export default routes;
