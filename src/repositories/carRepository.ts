import sql from "mssql";
import { getPool } from "../db/config.js";
import { Car } from "../models/carModel.js";

export const getAllCars = async (): Promise<Car[]> => {
  const pool = await getPool();
  const result = await pool.request().query("SELECT * FROM Car");
  return result.recordset;
};

export const getCarById = async (id: number): Promise<Car | null> => {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("CarID", sql.Int, id)
    .query("SELECT * FROM Car WHERE CarID = @CarID");
  return result.recordset[0] || null;
};

export const addCar = async (car: Car): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("CarModel", sql.VarChar, car.CarModel)
    .input("Manufacturer", sql.VarChar, car.Manufacturer)
    .input("Year", sql.Int, car.Year)
    .input("Color", sql.VarChar, car.Color)
    .input("RentalRate", sql.Decimal(10, 2), car.RentalRate)
    .input("Availability", sql.Bit, car.Availability)
    .query(`
      INSERT INTO Car (CarModel, Manufacturer, Year, Color, RentalRate, Availability)
      VALUES (@CarModel, @Manufacturer, @Year, @Color, @RentalRate, @Availability)
    `);
};

export const updateCar = async (id: number, car: Car): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("CarID", sql.Int, id)
    .input("CarModel", sql.VarChar, car.CarModel)
    .input("Manufacturer", sql.VarChar, car.Manufacturer)
    .input("Year", sql.Int, car.Year)
    .input("Color", sql.VarChar, car.Color)
    .input("RentalRate", sql.Decimal(10, 2), car.RentalRate)
    .input("Availability", sql.Bit, car.Availability)
    .query(`
      UPDATE Car
      SET CarModel = @CarModel,
          Manufacturer = @Manufacturer,
          Year = @Year,
          Color = @Color,
          RentalRate = @RentalRate,
          Availability = @Availability
      WHERE CarID = @CarID
    `);
};

export const deleteCar = async (id: number): Promise<void> => {
  const pool = await getPool();
  await pool.request().input("CarID", sql.Int, id).query("DELETE FROM Car WHERE CarID = @CarID");
};
