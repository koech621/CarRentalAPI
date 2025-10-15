import { Request, Response } from "express";
import * as bookingService from "../services/bookingService.js";

// GET all bookings
export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await bookingService.getAllBookings();
    res.status(200).json(bookings);
  } catch (error: any) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ message: "Error fetching bookings", error: error.message });
  }
};

// GET booking by ID
export const getBooking = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const booking = await bookingService.getBookingById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.status(200).json(booking);
  } catch (error: any) {
    console.error("Error fetching booking:", error);
    res.status(500).json({ message: "Error fetching booking", error: error.message });
  }
};

//  POST create booking
export const createBooking = async (req: Request, res: Response) => {
  try {
    await bookingService.addBooking(req.body);
    res.status(201).json({ message: "Booking created successfully" });
  } catch (error: any) {
    console.error("Error creating booking:", error);
    res.status(500).json({ message: "Error creating booking", error: error.message });
  }
};

//  PUT update booking
export const updateBooking = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await bookingService.updateBooking(id, req.body);
    res.status(200).json({ message: "Booking updated successfully" });
  } catch (error: any) {
    console.error("Error updating booking:", error);
    res.status(500).json({ message: "Error updating booking", error: error.message });
  }
};

//  DELETE booking
export const deleteBooking = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await bookingService.deleteBooking(id);
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting booking:", error);
    res.status(500).json({ message: "Error deleting booking", error: error.message });
  }
};
