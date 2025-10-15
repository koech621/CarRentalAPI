src/
 ┣ 📂controllers/       → Handles API logic
 ┣ 📂repositories/      → Handles SQL queries
 ┣ 📂services/          → Business logic (uses repositories)
 ┣ 📂routes/            → Express routes (auth, cars, bookings, etc.)
 ┣ 📂middleware/        → Authentication middleware (JWT)
 ┣ 📂models/            → TypeScript interfaces for DB entities
 ┣ 📂db/                → Database connection config
 ┗ 📜index.ts           → Application entry point
