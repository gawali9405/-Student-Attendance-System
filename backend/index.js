import express from "express";
import cors from "cors"; 
import "dotenv/config";
import studentRoutes from "./routes/studentRoutes.js";              
import connectDB from "./config/db.js";     

const app = express();
const PORT = process.env.PORT || 5000;
connectDB();
 
app.use(cors());
app.use(express.json());
 
app.use("/api/students", studentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});