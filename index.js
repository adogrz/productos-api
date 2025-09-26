const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta raíz
app.get("/", (req, res) => {
  res.status(200).send("Bienvenido a la API de Productos 📦");
});

// Importar rutas de productos
const productosRouter = require("./routes/productos");
app.use("/api/productos", productosRouter);

// Configurar Swagger
require("./swagger")(app);

// Arrancar servidor
app.listen(PORT, () => {
	console.log(`Servidor escuchando en http://localhost:${PORT}`);
	console.log(`Puedes ver todos los productos en http://localhost:${PORT}/api/productos`);
	console.log(`Documentación disponible en http://localhost:${PORT}/api-docs`);
});
