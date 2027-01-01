import { ObjectId } from 'mongodb';
import { getDb } from '../util/database.js';

export default class Product {
  constructor(title, price, description, imageUrl, id, userId) {
    this.title = title;
    this.price = price;
    this.description = description;
    this.imageUrl = imageUrl;
    this._id = id ? new ObjectId(id) : null;
    this.userId = userId;
  }

  async save() {
    const db = getDb();
    if (this._id) {
      // Update existing product
      return await db
        .collection('products')
        .updateOne({ _id: this._id }, { $set: this });
    } else {
      // Insert new product
      return await db.collection('products').insertOne(this);
    }
  }

  static async fetchAll() {
    const db = getDb();
    return await db.collection('products').find().toArray();
  }

  static async findById(prodId) {
    const db = getDb();
    return await db
      .collection('products')
      .find({ _id: new ObjectId(prodId) })
      .next();
  }

  static async deleteById(prodId) {
    const db = getDb();
    return await db
      .collection('products')
      .deleteOne({ _id: new ObjectId(prodId) });
  }
}