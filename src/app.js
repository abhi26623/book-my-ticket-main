import express from "express"
import cors from 'cors';
import authRoutes from "./module/auth/auth.routes.js";
import seatRoutes from "./module/seats/seats.routes.js";
import errorHandler from "./common/middleware/error_handler.js";

const app = express()

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); 
app.use("/api/seats", seatRoutes);

// Global error handler — must be LAST
app.use(errorHandler);

export default app