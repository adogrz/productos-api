const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const productosPath = path.join(__dirname, "../data/productos.json");

const leerProductos = () => JSON.parse(fs.readFileSync(productosPath, "utf-8"));
const guardarProductos = (productos) =>
  fs.writeFileSync(productosPath, JSON.stringify(productos, null, 2));

/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Obtiene todos los productos
 *     responses:
 *       200:
 *         description: Lista de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   nombre:
 *                     type: string
 *                   categoria:
 *                     type: string
 *                   precio:
 *                     type: number
 *                   stock:
 *                     type: integer
 *       500:
 *         description: Error del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.get("/", (req, res) => {
  try {
    const productos = leerProductos();
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ error: "Ocurrió un error al leer los productos." });
  }
});

/**
 * @swagger
 * /api/productos:
 *   post:
 *     summary: Crea un nuevo producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - categoria
 *               - precio
 *               - stock
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               precio:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Producto creado correctamente
 *       400:
 *         description: Faltan campos obligatorios
 */
router.post("/", (req, res) => {
  try {
    const { nombre, categoria, precio, stock } = req.body;
    if (!nombre || !categoria || precio === undefined || stock === undefined) {
      return res.status(400).json({
        error: "Faltan campos obligatorios: nombre, categoria, precio, stock.",
      });
    }

    const productos = leerProductos();
    const nuevoProducto = {
      id: productos.length + 1,
      nombre,
      categoria,
      precio,
      stock,
    };

    productos.push(nuevoProducto);
    guardarProductos(productos);

    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ error: "Ocurrió un error al guardar el producto." });
  }
});

/**
 * @swagger
 * /api/productos/{id}:
 *   put:
 *     summary: Actualiza un producto existente
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - categoria
 *               - precio
 *               - stock
 *             properties:
 *               nombre:
 *                 type: string
 *               categoria:
 *                 type: string
 *               precio:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente
 *       400:
 *         description: Faltan campos obligatorios
 *       404:
 *         description: Producto no encontrado
 */
router.put("/:id", (req, res) => {
  try {
    const idProducto = parseInt(req.params.id);
    const { nombre, categoria, precio, stock } = req.body;

    if (!nombre || !categoria || precio === undefined || stock === undefined) {
      return res.status(400).json({
        error: "Faltan campos obligatorios: nombre, categoria, precio, stock.",
      });
    }

    const productos = leerProductos();
    const producto = productos.find((p) => p.id === idProducto);

    if (!producto) return res.status(404).json({ error: "Producto no encontrado." });

    producto.nombre = nombre;
    producto.categoria = categoria;
    producto.precio = precio;
    producto.stock = stock;

    guardarProductos(productos);

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ error: "Ocurrió un error al actualizar el producto." });
  }
});

module.exports = router;
