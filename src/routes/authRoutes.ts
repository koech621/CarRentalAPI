import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sql from "mssql";
import { getPool } from "../db/config.js";

const router = express.Router();

// 🔹 Register new user
router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const pool = await getPool();

    await pool
      .request()
      .input("Email", sql.VarChar, email)
      .input("PasswordHash", sql.VarChar, hashedPassword)
      .query("INSERT INTO Users (Email, PasswordHash) VALUES (@Email, @PasswordHash)");

    res.status(201).json({ message: "User registered successfully!" });
  } catch (error: any) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔹 Login existing user
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const pool = await getPool();
    const result = await pool
      .request()
      .input("Email", sql.VarChar, email)
      .query("SELECT * FROM Users WHERE Email = @Email");

    if (result.recordset.length === 0)
      return res.status(404).json({ message: "User not found" });

    const user = result.recordset[0];
    const isMatch = await bcrypt.compare(password, user.PasswordHash);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user.UserID, email: user.Email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (error: any) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
