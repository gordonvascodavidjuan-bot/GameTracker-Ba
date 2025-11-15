import mongoose from "mongoose";

const juegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  genero: { type: String, required: true },
  horasJugadas: { type: Number, default: 0 },
  completado: { type: Boolean, default: false },
  puntuacion: { type: Number, default: 0 },
  imagen: { type: String, default: "" } // 🔥 URL de imagen
});

export default mongoose.model("Juego.", juegoSchema);
