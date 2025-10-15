import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { getPool } from './db/config.js';
import sql from 'mssql';
import authRoutes from "./routes/authRoutes.js";
import carRoutes from "./routes/carRoutes.js";

// Initialize express app
const app = express();

// Load environment variables
dotenv.config();

//  CORS must come before any routes
app.use(
  cors({
    origin: "*", // you can restrict to your frontend later
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Middleware
app.use(express.json());

// Root route
app.get('/', (_, res) => {
  res.send('Car Management API is running...');
});

// ---------------------------
// Car Routes (old basic GET endpoints)
// ---------------------------
app.get('/cars', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Car');
    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error', err);
    res.status(500).send('Server error');
  }
});

// ---------------------------
// Customer Routes
// ---------------------------
app.get('/customers', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Customer');
    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error', err);
    res.status(500).send('Server error');
  }
});

// ---------------------------
// Booking Routes
// ---------------------------
app.get('/bookings', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Booking');
    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error', err);
    res.status(500).send('Server error');
  }
});

// ---------------------------
// Location Routes
// ---------------------------
app.get('/locations', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Location');
    res.json(result.recordset);
  } catch (err) {
    console.error('SQL error', err);
    res.status(500).send('Server error');
  }
});



// ✅ Register API route modules BEFORE app.listen
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);

// ---------------------------
// Server Start + DB Connection Test
// ---------------------------
const port = process.env.PORT || 3000;

app.listen(port, async () => {
  console.log(` Server running at: http://localhost:${port}`);

  try {
    await getPool();
    console.log(' Database connection successful!');
  } catch (err) {
    console.error(' Database connection failed:', err);
  }
});


