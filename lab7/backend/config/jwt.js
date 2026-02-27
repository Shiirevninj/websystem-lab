const jwt = require('jsonwebtoken');

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'accesssecret';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'refreshsecret';
const ACCESS_TOKEN_EXP = '15m';  // 15 минут
const REFRESH_TOKEN_EXP = '7d';  // 7 хоног

module.exports = {
  jwt,
  ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET,
  ACCESS_TOKEN_EXP,
  REFRESH_TOKEN_EXP
};
