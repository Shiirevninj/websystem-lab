const express = require('express');
const Place = require('../models/Place');
const router = express.Router();

const isAuthenticated = (req, res, next) => {
  if (!req.session.userId) return res.status(403).json({ message: "Forbidden" });
  next();
};

const isOwner = async (req, res, next) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Place not found" });
    if (place.userId.toString() !== req.session.userId) return res.status(403).json({ message: "Forbidden" });
    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const validatePlace = (data) => {
  const { title, address } = data;
  if (!title || title.trim() === '') return "Title is required";
  if (!address || address.trim() === '') return "Address is required";
  return null;
};

router.get('/', isAuthenticated, async (req, res) => {
  try {
    const places = await Place.find({ userId: req.session.userId });
    res.json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', isAuthenticated, async (req, res) => {
  const error = validatePlace(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const newPlace = await Place.create({ ...req.body, userId: req.session.userId });
    res.json(newPlace);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', isAuthenticated, isOwner, async (req, res) => {
  const error = validatePlace(req.body);
  if (error) return res.status(400).json({ message: error });
  try {
    const place = await Place.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', isAuthenticated, isOwner, async (req, res) => {
  try {
    await Place.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
