const express = require("express");
const app = express();
app.use(express.json());

// Importamos el controlador
const userController = require("./controllers/userController");

// Rutas de demostración
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente");
});

// Error sincrónico
app.get("/error-sincrono", (req, res) => {
  try {
    throw new Error("Error sincrónico detectado");
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Ruta con error asincrónico
app.get("/error-asincrono", async (req, res, next) => {
  try {
    await Promise.reject(new Error("Error asincrónico detectado"));
  } catch (error) {
    next(error);
  }
});

// Ruta con validación
app.post("/usuario", userController.crearUsuario);

// Middleware global de manejo de errores
app.use((err, req, res, next) => {
  console.error("Error capturado:", err.message);

  res.status(500).json({
    status: "error",
    message: err.message || "Error inesperado"
  });
});


app.get("/middleware-async", async (req, res, next) => {
  try {
    await Promise.reject(new Error("Error asincrónico en middleware"));
  } catch (error) {
    next(error);
  }
});


// Ruta que provoca un unhandledRejection
app.get("/unhandled", (req, res) => {
  Promise.reject("Promesa rechazada sin catch");
  res.send("Probando unhandledRejection");
});

// Ruta que provoca un uncaughtException
app.get("/uncaught", (req, res) => {
  throw new Error("Error sin catch");
  res.send("Probando uncaughtException");
});


// Captura de errores globales del proceso
process.on("unhandledRejection", reason => {
  console.error("Unhandled Rejection:", reason);
});

process.on("uncaughtException", error => {
  console.error("Uncaught Exception:", error);
  process.exit(1); // Reinicio recomendado
});

app.listen(3000, () => console.log("Servidor en puerto 3000"));
