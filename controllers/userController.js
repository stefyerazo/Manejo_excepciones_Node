exports.crearUsuario = (req, res, next) => {
  const { nombre, edad } = req.body;

  if (!nombre) {
    return next(new Error("El campo 'nombre' es obligatorio"));
  }

  if (!edad || edad < 18) {
    return next(new Error("El usuario debe tener al menos 18 años"));
  }

  res.json({
    mensaje: "Usuario creado correctamente",
    data: { nombre, edad }
  });
};
