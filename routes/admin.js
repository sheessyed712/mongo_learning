import express from 'express';
import {
  getProducts,
  getProduct,
  getAdminProducts,
  getAddProduct,
  postAddProduct,
  getEditProduct,
  postEditProduct,
  postDeleteProduct,
  postCart,
  getCart,
  postCartDeleteProduct,
  postOrder,
  getOrders,
} from '../controllers/admin.js';

const router = express.Router();

// Shop routes
router.get('/', getProducts);
router.get('/products', getProducts);
router.get('/products/:productId', getProduct);


router.get('/cart', getCart);
router.post('/cart-delete-item', postCartDeleteProduct);

router.post('/create-order', postOrder);
router.get('/orders', getOrders);

router.post('/cart', postCart);
// Admin routes
router.get('/admin/products', getAdminProducts);
router.get('/admin/add-product', getAddProduct);
router.post('/admin/add-product', postAddProduct);
router.get('/admin/edit-product/:productId', getEditProduct);
router.post('/admin/edit-product', postEditProduct);
router.post('/admin/delete-product', postDeleteProduct);

export default router;