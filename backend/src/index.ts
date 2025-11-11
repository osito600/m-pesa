import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import './db'; // Initializes database connection
import authRoutes from './authRoutes'; // Import the new auth router

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Health check route
app.get('/api', (req: Request, res: Response) => {
  res.send('Hello, World! This is the backend server.');
});

// Use the auth routes
app.use('/api/auth', authRoutes);

app.listen(port, () => {
  console.log(`Backend server is running at http://localhost:${port}`);
});
