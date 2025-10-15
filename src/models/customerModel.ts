// src/models/customerModel.ts
export interface Customer {
  CustomerID?: number;
  FirstName: string;
  LastName: string;
  Email: string;
  Phone: string;
  Address?: string;
}
