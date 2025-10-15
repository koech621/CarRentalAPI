



// src/controllers/carController.ts
import { Request, Response } from "express";
import * as carService from "../services/carService.js";

/**
 * Controller functions handle HTTP requests
 * and delegate business logic to the service layer.
 */

// GET all cars
export const getCars = async (req: Request, res: Response) => {
  try {
    const cars = await carService.getAllCars();
    res.status(200).json(cars);
  } catch (error: any) {
    console.error("Error fetching cars:", error);
    res.status(500).json({ message: "Error fetching cars", error: error.message });
  }
};

// GET car by ID
export const getCar = async (req: Request, res: Response) => {
  try {
    const carId = Number(req.params.id);
    const car = await carService.getCarById(carId);
    if (!car) return res.status(404).json({ message: "Car not found" });
    res.status(200).json(car);
  } catch (error: any) {
    console.error("Error fetching car:", error);
    res.status(500).json({ message: "Error fetching car", error: error.message });
  }
};

// POST new car
export const createCar = async (req: Request, res: Response) => {
  try {
    await carService.addCar(req.body);
    res.status(201).json({ message: "Car added successfully" });
  } catch (error: any) {
    console.error("Error adding car:", error);
    res.status(500).json({ message: "Error adding car", error: error.message });
  }
};

// PUT (update) existing car
export const updateCar = async (req: Request, res: Response) => {
  try {
    const carId = Number(req.params.id);
    await carService.updateCar(carId, req.body);
    res.status(200).json({ message: "Car updated successfully" });
  } catch (error: any) {
    console.error("Error updating car:", error);
    res.status(500).json({ message: "Error updating car", error: error.message });
  }
};

// DELETE car
export const deleteCar = async (req: Request, res: Response) => {
  try {
    const carId = Number(req.params.id);
    await carService.deleteCar(carId);
    res.status(200).json({ message: "Car deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting car:", error);
    res.status(500).json({ message: "Error deleting car", error: error.message });
  }
};
