import { getPool } from "../db/config.js";
import sql from "mssql";
import { Location } from "../models/location.Model.js";

export const getAllLocations = async () => {
  const pool = await getPool();
  const result = await pool.request().query("SELECT * FROM Location");
  return result.recordset;
};

export const getLocationById = async (id: number) => {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("LocationID", sql.Int, id)
    .query("SELECT * FROM Location WHERE LocationID = @LocationID");
  return result.recordset[0];
};

export const addLocation = async (location: Location) => {
  const pool = await getPool();
  const { CarID, LocationName, Address, ContactNumber } = location;

  await pool
    .request()
    .input("CarID", sql.Int, CarID)
    .input("LocationName", sql.VarChar, LocationName)
    .input("Address", sql.VarChar, Address)
    .input("ContactNumber", sql.VarChar, ContactNumber)
    .query(
      `INSERT INTO Location (CarID, LocationName, Address, ContactNumber)
       VALUES (@CarID, @LocationName, @Address, @ContactNumber)`
    );
};

export const updateLocation = async (id: number, location: Location) => {
  const pool = await getPool();
  const { CarID, LocationName, Address, ContactNumber } = location;

  await pool
    .request()
    .input("LocationID", sql.Int, id)
    .input("CarID", sql.Int, CarID)
    .input("LocationName", sql.VarChar, LocationName)
    .input("Address", sql.VarChar, Address)
    .input("ContactNumber", sql.VarChar, ContactNumber)
    .query(
      `UPDATE Location 
       SET CarID = @CarID,
           LocationName = @LocationName,
           Address = @Address,
           ContactNumber = @ContactNumber
       WHERE LocationID = @LocationID`
    );
    
};
export const deleteLocation = async (id: number) => {
  const pool = await getPool();
  await pool
    .request()
    .input("LocationID", sql.Int, id)
    .query("DELETE FROM Location WHERE LocationID = @LocationID");
};

