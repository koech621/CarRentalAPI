import { Request, Response } from "express";
import * as locationService from "../services/location.Service.js";

// GET all locations
export const getLocations = async (req: Request, res: Response) => {
  try {
    const locations = await locationService.getAllLocations();
    res.status(200).json(locations);
  } catch (error: any) {
    console.error("Error fetching locations:", error);
    res.status(500).json({ message: "Error fetching locations" });
  }
};

// GET location by ID
export const getLocation = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const location = await locationService.getLocationById(id);
    if (!location) return res.status(404).json({ message: "Location not found" });
    res.status(200).json(location);
  } catch (error: any) {
    console.error("Error fetching location:", error);
    res.status(500).json({ message: "Error fetching location" });
  }
};

// POST new location
export const createLocation = async (req: Request, res: Response) => {
  try {
    await locationService.addLocation(req.body);
    res.status(201).json({ message: "Location added successfully" });
  } catch (error: any) {
    console.error("Error adding location:", error);
    res.status(500).json({ message: "Error adding location" });
  }
};

// PUT update location
export const updateLocation = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await locationService.updateLocation(id, req.body);
    res.status(200).json({ message: "Location updated successfully" });
  } catch (error: any) {
    console.error("Error updating location:", error);
    res.status(500).json({ message: "Error updating location" });
  }
};

// DELETE location
export const deleteLocation = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await locationService.deleteLocation(id);
    res.status(200).json({ message: "Location deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting location:", error);
    res.status(500).json({ message: "Error deleting location" });
  }
};
