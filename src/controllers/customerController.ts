import { Request, Response } from "express";
import * as customerService from "../services/customerService.js";

// Get all customers
export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await customerService.getAllCustomers();
    res.status(200).json(customers);
  } catch (error: any) {
    res.status(500).json({ message: "Error fetching customers", error: error.message });
  }
};

// Get customer by ID
export const getCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const customer = await customerService.getCustomerById(id);
    if (!customer) return res.status(404).json({ message: "Customer not found" });
    res.status(200).json(customer);
  } catch (error: any) {
    res.status(500).json({ message: "Error fetching customer", error: error.message });
  }
};

// Add new customer
export const createCustomer = async (req: Request, res: Response) => {
  try {
    await customerService.addCustomer(req.body);
    res.status(201).json({ message: "Customer added successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Error adding customer", error: error.message });
  }
};

// Update customer
export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await customerService.updateCustomer(id, req.body);
    res.status(200).json({ message: "Customer updated successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Error updating customer", error: error.message });
  }
};

// Delete customer
export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await customerService.deleteCustomer(id);
    res.status(200).json({ message: "Customer deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Error deleting customer", error: error.message });
  }
};
