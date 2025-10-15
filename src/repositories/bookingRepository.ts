import sql from "mssql";
import { getPool } from "../db/config.js";
import { Booking } from "../models/bookingModel.js";

// 🟢 Get all bookings
export const fetchAll = async (): Promise<Booking[]> => {
  const pool = await getPool();
  const result = await pool.request().query(`
    SELECT 
      b.BookingID, 
      b.CarID, 
      b.CustomerID, 
      c.FirstName + ' ' + c.LastName AS CustomerName,
      car.CarModel AS CarName,
      b.StartDate, 
      b.EndDate, 
      b.TotalCost, 
      b.Status
    FROM Booking b
    JOIN Customer c ON b.CustomerID = c.CustomerID
    JOIN Car car ON b.CarID = car.CarID
  `);
  return result.recordset;
};

// Get one booking by ID
export const fetchById = async (id: number): Promise<Booking | null> => {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("BookingID", sql.Int, id)
    .query("SELECT * FROM Booking WHERE BookingID = @BookingID");
  return result.recordset[0] || null;
};

//  Insert a new booking
export const insert = async (booking: Booking): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("CarID", sql.Int, booking.CarID)
    .input("CustomerID", sql.Int, booking.CustomerID)
    .input("StartDate", sql.DateTime, booking.StartDate)
    .input("EndDate", sql.DateTime, booking.EndDate)
    .input("TotalCost", sql.Decimal(10, 2), booking.TotalCost)
    .input("Status", sql.VarChar, booking.Status)
    .query(`
      INSERT INTO Booking (CarID, CustomerID, StartDate, EndDate, TotalCost, Status)
      VALUES (@CarID, @CustomerID, @StartDate, @EndDate, @TotalCost, @Status)
    `);
};

//  Update existing booking
export const update = async (id: number, booking: Booking): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("BookingID", sql.Int, id)
    .input("CarID", sql.Int, booking.CarID)
    .input("CustomerID", sql.Int, booking.CustomerID)
    .input("StartDate", sql.DateTime, booking.StartDate)
    .input("EndDate", sql.DateTime, booking.EndDate)
    .input("TotalCost", sql.Decimal(10, 2), booking.TotalCost)
    .input("Status", sql.VarChar, booking.Status)
    .query(`
      UPDATE Booking
      SET CarID = @CarID,
          CustomerID = @CustomerID,
          StartDate = @StartDate,
          EndDate = @EndDate,
          TotalCost = @TotalCost,
          Status = @Status
      WHERE BookingID = @BookingID
    `);
};

//  Delete booking
export const remove = async (id: number): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("BookingID", sql.Int, id)
    .query("DELETE FROM Booking WHERE BookingID = @BookingID");
};
