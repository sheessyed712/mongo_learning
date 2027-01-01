import express from 'express';
import { mongoConnect } from './util/database.js';
import adminRoutes from './routes/admin.js';
import User from './models/user.js';

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static('public'));

// Middleware: attach a dummy user to every incoming request

app.use(async (req, res, next) => {
  try {
    const user = await User.findUserById('6b37895f2721b6017eee258d');
    if (user) {
      req.user = new User(user.name, user.email, user.cart, user._id);
    }
    next();
  } catch (err) {
    console.log(err);
    next();
  }
});
app.use(adminRoutes);

const startServer = async () => {
  await mongoConnect();
  app.listen(3000, () => console.log('Server running on http://localhost:3000'));
};

startServer();