module.exports = (places) => {
  const router = require('express').Router();

  router.get('/:userId', (req, res) => {
    const userPlaces = places.filter(p => p.userId === req.params.userId);
    res.json(userPlaces);
  });

  router.post('/', (req, res) => {
    const newPlace = { id: Date.now().toString(), ...req.body };
    places.push(newPlace);
    res.json(newPlace);
  });

  router.put('/:id', (req, res) => {
    const idx = places.findIndex(p => p.id === req.params.id);
    places[idx] = { ...places[idx], ...req.body };
    res.json(places[idx]);
  });

  router.delete('/:id', (req, res) => {
    places = places.filter(p => p.id !== req.params.id); 
    res.json({ success: true });
  });

  return router;
};
