import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import taskRoutes from './routes/taskRoutes';
import { setupSwagger } from './utils/swagger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- 1. Enhanced CORS Configuration ---
// This allows your React frontend (5173) to securely communicate with this API
app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

// --- 2. Request Logging Middleware (Optional but helpful for debugging) ---
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// --- 3. API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Health Check Route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ 
    status: 'success', 
    message: 'Primetrade API is fully operational 🚀' 
  });
});

// --- 4. Swagger Documentation ---
setupSwagger(app); 

// --- 5. Global Error Handler ---
// This catches any "Internal Server Errors" and prints them to your terminal
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('SERVER_ERROR:', err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// --- 6. Start Server ---
app.listen(PORT, () => {
  console.log(`
  ================================================
  🚀 SERVER RUNNING: http://localhost:${PORT}
  📚 SWAGGER DOCS:   http://localhost:${PORT}/api-docs
  ================================================
  `);
});