import { Car } from "../models/carModel.js";
import * as carRepo from "../repositories/carRepository.js";

export const getAllCars = async (): Promise<Car[]> => {
  return await carRepo.getAllCars();
};

export const getCarById = async (id: number): Promise<Car | null> => {
  return await carRepo.getCarById(id);
};

export const addCar = async (car: Car): Promise<void> => {
  await carRepo.addCar(car);
};

export const updateCar = async (id: number, car: Car): Promise<void> => {
  await carRepo.updateCar(id, car);
};

export const deleteCar = async (id: number): Promise<void> => {
  await carRepo.deleteCar(id);
};
