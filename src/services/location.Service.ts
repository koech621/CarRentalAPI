import * as locationRepo from "../repositories/locationRepository.js";
import { Location } from "../models/location.Model.js";

export const getAllLocations = () => locationRepo.getAllLocations();
export const getLocationById = (id: number) => locationRepo.getLocationById(id);
export const addLocation = (location: Location) => locationRepo.addLocation(location);
export const updateLocation = (id: number, location: Location) => locationRepo.updateLocation(id, location);
export const deleteLocation = (id: number) => locationRepo.deleteLocation(id);

