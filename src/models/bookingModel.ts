// src/models/bookingModel.ts
export interface Booking {
  BookingID?: number;
  CarID: number;
  CustomerID: number;
  StartDate: Date;
  EndDate: Date;
  TotalCost: number;
  Status: string; // e.g., "Pending", "Confirmed", "Completed"
}
