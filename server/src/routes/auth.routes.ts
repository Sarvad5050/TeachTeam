import { Router } from 'express';
import * as ctrl from '../controllers/auth.controller';
import { requireAuth } from '../middleware/auth';
import { validateBody } from '../middleware/validate';

const router = Router();

router.post('/signup', validateBody(ctrl.signUpSchema), ctrl.signUp);
router.post('/signin', validateBody(ctrl.signInSchema), ctrl.signIn);
router.get('/me', requireAuth, ctrl.me);

export default router;
