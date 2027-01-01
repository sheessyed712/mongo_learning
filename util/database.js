// util/database.js — clean async/await, NO callbacks
import { MongoClient } from 'mongodb';

let _db;

export const mongoConnect = async () => {
  const client = await MongoClient.connect('mongodb+srv://udemy:udemy123@cluster0.tcaoqv3.mongodb.net/');
  _db = client.db(); // store it once so you never have to reconnect
  console.log('Connected to MongoDB!');
};

export const getDb = () => {
  if (!_db) throw new Error('No database found!');
  return _db;
};