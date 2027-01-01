import { ObjectId } from 'mongodb';
import { getDb } from '../util/database.js';

export default class User {
  constructor(username, email, cart = { items: [] }, id) {
    this.name = username;
    this.email = email;
    this.cart = cart;
    this._id = id;
  }

  async save() {
    const db = getDb();
    return await db.collection('users').insertOne(this);
  }

  async addToCart(product) {
    const cartProductIndex = this.cart.items.findIndex((cp) => {
      return cp.productId.toString() === product._id.toString();
    });

    let newQuantity = 1;
    const updatedCartItems = [...this.cart.items];

    if (cartProductIndex >= 0) {
      newQuantity = this.cart.items[cartProductIndex].quantity + 1;
      updatedCartItems[cartProductIndex].quantity = newQuantity;
    } else {
      updatedCartItems.push({
        productId: new ObjectId(product._id),
        quantity: newQuantity,
      });
    }

    const updatedCart = { items: updatedCartItems };
    const db = getDb();

    return await db
      .collection('users')
      .updateOne(
        { _id: new ObjectId(this._id) },
        { $set: { cart: updatedCart } }
      );
  }

  async getCart() {
    const db = getDb();
    const productIds = this.cart.items.map((i) => i.productId);

    const products = await db
      .collection('products')
      .find({ _id: { $in: productIds } })
      .toArray();

    return products.map((p) => {
      return {
        ...p,
        quantity: this.cart.items.find((i) => {
          return i.productId.toString() === p._id.toString();
        }).quantity,
      };
    });
  }

  async deleteItemFromCart(productId) {
    // Keep every item EXCEPT the one matching productId
    const updatedCartItems = this.cart.items.filter((item) => {
      return item.productId.toString() !== productId.toString();
    });

    const db = getDb();
    return await db
      .collection('users')
      .updateOne(
        { _id: new ObjectId(this._id) },
        { $set: { cart: { items: updatedCartItems } } }
      );
  }

  static async findUserById(userId) {
    const db = getDb();
    return await db
      .collection('users')
      .findOne({ _id: new ObjectId(userId) });
  }

  async addOrder() {
    const db = getDb();
    // 1. Get full product details for everything currently in the cart
    const products = await this.getCart();

    const order = {
      items: products,
      user: {
        _id: new ObjectId(this._id),
        name: this.name,
      },
    };

    // 2. Insert the order into the 'orders' collection
    await db.collection('orders').insertOne(order);

    // 3. Empty the cart in memory and in the 'users' collection
    this.cart = { items: [] };
    return await db
      .collection('users')
      .updateOne(
        { _id: new ObjectId(this._id) },
        { $set: { cart: { items: [] } } }
      );
  }

  async getOrders() {
    const db = getDb();
    return await db
      .collection('orders')
      .find({ 'user._id': new ObjectId(this._id) })
      .toArray();
  }
}