// app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import juegosRouter from "./routes/juegos.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch((err) => console.error("❌ Error al conectar con MongoDB:", err));

// 🕹️ Ruta principal
app.get("/", (req, res) => {
  res.send("API de GameTracker funcionando correctamente!");
});

// 🎮 Rutas del proyecto
app.use("/api/juegos", juegosRouter);

export default app;
