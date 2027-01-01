import Product from '../models/product.js';

export const getProducts = async (req, res) => {
  try {
    const products = await Product.fetchAll();
    res.render('products', { products });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to fetch products');
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).send('Product not found');
    }
    res.render('product-detail', { product });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to fetch product details');
  }
};

export const getAdminProducts = async (req, res) => {
  try {
    const products = await Product.fetchAll();
    res.render('admin-products', { products });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to fetch admin products');
  }
};

export const getAddProduct = (req, res) => {
  res.render('add-product', { editing: false, product: null });
};

export const postAddProduct = async (req, res) => {
  try {
    const { title, price, description, imageUrl } = req.body;
    const product = new Product(
  title,
  price,
  description,
  imageUrl,
  null,
  req.user._id
);
    await product.save();
    res.redirect('/admin/products');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to create product');
  }
};

export const postCart = async (req, res) => {
  try {
    const prodId = req.body.productId;
    const product = await Product.findById(prodId);
    await req.user.addToCart(product);
    res.redirect('/');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to add to cart');
  }
};

export const getEditProduct = async (req, res) => {
  const editMode = req.query.edit === 'true';
  if (!editMode) {
    return res.redirect('/');
  }
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.redirect('/');
    }
    res.render('add-product', { editing: true, product });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to load edit page');
  }
};

export const postEditProduct = async (req, res) => {
  try {
    const { productId, title, price, description, imageUrl } = req.body;
    const product = new Product(title, price, description, imageUrl, productId);
    await product.save();
    res.redirect('/admin/products');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to update product');
  }
};

export const postDeleteProduct = async (req, res) => {
  try {
    await Product.deleteById(req.body.productId);
    res.redirect('/admin/products');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to delete product');
  }
};


export const getCart = async (req, res) => {
  try {
    const products = await req.user.getCart();
    res.render('cart', { products });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to load cart');
  }
};

export const postCartDeleteProduct = async (req, res) => {
  try {
    const prodId = req.body.productId;
    await req.user.deleteItemFromCart(prodId);
    res.redirect('/cart');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to delete item from cart');
  }
};


export const postOrder = async (req, res) => {
  try {
    await req.user.addOrder();
    res.redirect('/orders');
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to place order');
  }
};

export const getOrders = async (req, res) => {
  try {
    const orders = await req.user.getOrders();
    console.log('User Orders:', orders); // Task 3: console log the orders
    res.render('orders', { orders });
  } catch (err) {
    console.log(err);
    res.status(500).send('Failed to fetch orders');
  }
};