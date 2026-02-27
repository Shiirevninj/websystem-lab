const express = require('express');
const User = require('../models/User');
const router = express.Router();
const authenticateToken = require('../middlewares/auth');
const { jwt, ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET, ACCESS_TOKEN_EXP, REFRESH_TOKEN_EXP } = require('../config/jwt');

let refreshTokens = []; 

const generateTokens = (user) => {
  const accessToken = jwt.sign({ id: user._id }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXP });
  const refreshToken = jwt.sign({ id: user._id }, REFRESH_TOKEN_SECRET, { expiresIn: REFRESH_TOKEN_EXP });
  return { accessToken, refreshToken };
};

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ success: false, message: "Бүгдийг бөглөх шаардлагатай" });
  
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email аль хэдийн байна" });
    }

    const newUser = await User.create({ name, email, password });
    const tokens = generateTokens(newUser);
    refreshTokens.push(tokens.refreshToken);

    res.json({ 
      success: true, 
      data: { 
        user: { id: newUser._id, name: newUser.name, email: newUser.email }, 
        access_token: tokens.accessToken, 
        refresh_token: tokens.refreshToken 
      } 
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email/password хэрэгтэй" });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Буруу байна" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: "Буруу байна" });

    const tokens = generateTokens(user);
    refreshTokens.push(tokens.refreshToken);

    res.json({
      user: { id: user._id, name: user.name, email: user.email },
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      expires_in: 15 * 60,
      token_type: "Bearer"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/token', (req, res) => {
  const { token } = req.body;
  if (!token) return res.sendStatus(401);
  if (!refreshTokens.includes(token)) return res.sendStatus(403);

  jwt.verify(token, REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    const accessToken = jwt.sign({ id: user.id }, ACCESS_TOKEN_SECRET, { expiresIn: ACCESS_TOKEN_EXP });
    res.json({ access_token: accessToken, expires_in: 15 * 60, token_type: "Bearer" });
  });
});

router.post('/logout', (req, res) => {
  const { token } = req.body;
  refreshTokens = refreshTokens.filter(t => t !== token);
  res.json({ message: "Logged out" });
});

module.exports = router;
