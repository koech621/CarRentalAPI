CREATE TABLE Car (
    CarID INT PRIMARY KEY IDENTITY(1,1),
    CarModel VARCHAR(50),
    Manufacturer VARCHAR(50),
    Year INT,
    Color VARCHAR(30),
    RentalRate DECIMAL(10,2),
    Availability BIT
);

CREATE TABLE Customer (
    CustomerID INT PRIMARY KEY IDENTITY(1,1),
    FirstName VARCHAR(50),
    LastName VARCHAR(50),
    Email VARCHAR(100) UNIQUE,
    PhoneNumber VARCHAR(20),
    Address VARCHAR(100)
);

CREATE TABLE Booking (
    BookingID INT PRIMARY KEY IDENTITY(1,1),
    CarID INT FOREIGN KEY REFERENCES Car(CarID),
    CustomerID INT FOREIGN KEY REFERENCES Customer(CustomerID),
    RentalStartDate DATE,
    RentalEndDate DATE,
    TotalAmount DECIMAL(10,2)
);


CREATE TABLE Location (
    LocationID INT PRIMARY KEY IDENTITY(1,1),
    CarID INT FOREIGN KEY REFERENCES Car(CarID),
    LocationName VARCHAR(50),
    Address VARCHAR(100),
    ContactNumber VARCHAR(20)
);
CREATE TABLE Users (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    Email VARCHAR(100) UNIQUE NOT NULL,
    PasswordHash VARCHAR(255) NOT NULL
);
INSERT INTO Car (CarModel, Manufacturer, Year, Color, RentalRate, Availability)
VALUES 
('Corolla', 'Toyota', 2022, 'White', 70.00, 1),
('Civic', 'Honda', 2021, 'Blue', 65.00, 1),
('Camry', 'Toyota', 2020, 'Black', 60.00, 1),
('Mazda3', 'Mazda', 2023, 'Red', 80.00, 1),
('Altima', 'Nissan', 2022, 'Gray', 75.00, 1);

-- Customer
INSERT INTO Customer (FirstName, LastName, Email, PhoneNumber, Address)
VALUES
('John', 'Doe', 'john.doe@example.com', '0722111222', 'Nairobi, Kenya'),
('Jane', 'Smith', 'jane.smith@example.com', '0722333444', 'Eldoret, Kenya'),
('Paul', 'Kamau', 'paul.kamau@example.com', '0711444555', 'Kisumu, Kenya'),
('Mary', 'Omondi', 'mary.omondi@example.com', '0700111222', 'Mombasa, Kenya'),
('Lucy', 'Chebet', 'lucy.chebet@example.com', '0799888777', 'Nakuru, Kenya');

-- Booking
INSERT INTO Booking (CarID, CustomerID, RentalStartDate, RentalEndDate, TotalAmount)
VALUES
(1, 1, '2025-09-20', '2025-09-25', 350.00),
(2, 2, '2025-09-21', '2025-09-23', 130.00),
(3, 3, '2025-09-22', '2025-09-27', 300.00),
(4, 4, '2025-09-23', '2025-09-28', 400.00),
(5, 5, '2025-09-24', '2025-09-30', 450.00);
INSERT INTO Location (CarID, LocationName, Address, ContactNumber)
VALUES
(1, 'Downtown Branch', 'Moi Avenue, Nairobi', '0700000001'),
(2, 'Westlands Branch', 'Waiyaki Way, Nairobi', '0700000002'),
(3, 'Kisumu Branch', 'Oginga Odinga St, Kisumu', '0700000003'),
(4, 'Mombasa Branch', 'Nkrumah Rd, Mombasa', '0700000004'),
(5, 'Eldoret Branch', 'Uganda Rd, Eldoret', '0700000005');