const express = require('express');
const session = require('express-session');
const cors = require('cors');
const connectDB = require('./config/db');
const MongoStore = require('connect-mongo');

const userRoutes = require('./routes/users');
const placeRoutes = require('./routes/places');

connectDB();
const app = express();

app.use(express.json());


app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use(session({
  secret: 'mysecretkey',            
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lab6db',
    collectionName: 'sessions'
  }),
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,     
    sameSite: 'lax',                  
    secure: false                    
  }
}));

app.use('/api/users', userRoutes);
app.use('/api/places', placeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
