import * as bookingRepository from "../repositories/bookingRepository.js";
import { Booking } from "../models/bookingModel.js";

export const getAllBookings = () => bookingRepository.fetchAll();
export const getBookingById = (id: number) => bookingRepository.fetchById(id);
export const addBooking = (booking: Booking) => bookingRepository.insert(booking);
export const updateBooking = (id: number, booking: Booking) => bookingRepository.update(id, booking);
export const deleteBooking = (id: number) => bookingRepository.remove(id);
