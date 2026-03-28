import { Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../middlewares/authMiddleware';

// 1. CREATE a Task
export const createTask = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const { title, description } = req.body;
    const userId = req.user?.userId;

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        userId,
      },
    });

    res.status(201).json({ message: 'Task created successfully', task: newTask });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

// 2. READ Tasks (Role-based filtering)
export const getTasks = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const role = req.user?.role;

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    let tasks;

    // If ADMIN, fetch all tasks. If USER, fetch only their tasks.
    if (role === 'ADMIN') {
      tasks = await prisma.task.findMany({ include: { user: { select: { email: true } } } });
    } else {
      tasks = await prisma.task.findMany({ where: { userId } });
    }

    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

// 3. UPDATE a Task (Status or Details)
export const updateTask = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    // FIX: Explicitly tell TypeScript this is a string
    const id = req.params.id as string; 
    const { title, description, status } = req.body;
    const userId = req.user?.userId;
    const role = req.user?.role;

    // Find the task first
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    // Ensure the user owns the task OR is an admin
    if (task.userId !== userId && role !== 'ADMIN') {
      return res.status(403).json({ error: 'Not authorized to update this task' });
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: { title, description, status },
    });

    res.status(200).json({ message: 'Task updated', task: updatedTask });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

// 4. DELETE a Task
export const deleteTask = async (req: AuthRequest, res: Response): Promise<any> => {
  try {
    // FIX: Explicitly tell TypeScript this is a string
    const id = req.params.id as string; 
    const userId = req.user?.userId;
    const role = req.user?.role;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    if (task.userId !== userId && role !== 'ADMIN') {
      return res.status(403).json({ error: 'Not authorized to delete this task' });
    }

    await prisma.task.delete({ where: { id } });

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};