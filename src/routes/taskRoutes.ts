import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/taskController';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

// Notice how `authenticate` is placed before the controller function
// This ensures the user must be logged in with a valid JWT to access these!
router.post('/', authenticate, createTask);
router.get('/', authenticate, getTasks);
router.put('/:id', authenticate, updateTask);
router.delete('/:id', authenticate, deleteTask);

export default router;