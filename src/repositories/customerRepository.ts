import sql from "mssql";
import { getPool } from "../db/config.js";
import { Customer } from "../models/customerModel.js";

//  Get all customers
export const fetchAll = async (): Promise<Customer[]> => {
  const pool = await getPool();
  const result = await pool.request().query("SELECT * FROM Customer");
  return result.recordset;
};

//  Get one customer by ID
export const fetchById = async (id: number): Promise<Customer | null> => {
  const pool = await getPool();
  const result = await pool
    .request()
    .input("CustomerID", sql.Int, id)
    .query("SELECT * FROM Customer WHERE CustomerID = @CustomerID");
  return result.recordset[0] || null;
};

//  Insert a new customer
export const insert = async (customer: Customer): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("FirstName", sql.VarChar, customer.FirstName)
    .input("LastName", sql.VarChar, customer.LastName)
    .input("Email", sql.VarChar, customer.Email)
    .input("Phone", sql.VarChar, customer.Phone)
    .input("Address", sql.VarChar, customer.Address ?? null)
    .query(`
      INSERT INTO Customer (FirstName, LastName, Email, Phone, Address)
      VALUES (@FirstName, @LastName, @Email, @Phone, @Address)
    `);
};

//  Update existing customer
export const update = async (id: number, customer: Customer): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("CustomerID", sql.Int, id)
    .input("FirstName", sql.VarChar, customer.FirstName)
    .input("LastName", sql.VarChar, customer.LastName)
    .input("Email", sql.VarChar, customer.Email)
    .input("Phone", sql.VarChar, customer.Phone)
    .input("Address", sql.VarChar, customer.Address ?? null)
    .query(`
      UPDATE Customer
      SET FirstName = @FirstName,
          LastName = @LastName,
          Email = @Email,
          Phone = @Phone,
          Address = @Address
      WHERE CustomerID = @CustomerID
    `);
};

//  Delete customer
export const remove = async (id: number): Promise<void> => {
  const pool = await getPool();
  await pool
    .request()
    .input("CustomerID", sql.Int, id)
    .query("DELETE FROM Customer WHERE CustomerID = @CustomerID");
};
