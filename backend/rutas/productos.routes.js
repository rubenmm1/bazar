import { Router } from 'express';
import * as productosController from '../controllers/productos.controller.js';
 
const productosRoutes = Router();
 
/**
 * ==========================================
 * 📦 RUTAS DE PRODUCTOS
 * ==========================================
 */
 
// Obtener todos los productos
productosRoutes.get('/', productosController.getProductos);
 
 
 
export default productosRoutes;