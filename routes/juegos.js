import express from "express";
import Juego from "../models/juego.js";

const router = express.Router();

// 🟢 Obtener todos los juegos
router.get("/", async (req, res) => {
  try {
    const juegos = await Juego.find();
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 🟡 Agregar un nuevo juego
router.post("/", async (req, res) => {
  try {
    const nuevoJuego = new Juego(req.body);
    const guardado = await nuevoJuego.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 🟠 Editar un juego por ID
router.put("/:id", async (req, res) => {
  try {
    const juegoEditado = await Juego.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(juegoEditado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 🔴 Eliminar un juego por ID
router.delete("/:id", async (req, res) => {
  try {
    await Juego.findByIdAndDelete(req.params.id);
    res.json({ message: "Juego eliminado correctamente" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
