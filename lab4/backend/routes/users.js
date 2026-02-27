module.exports = (users) => {
  const router = require('express').Router();

  router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: "Email registered" });
    }

    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);

    res.json({ id: newUser.id, name, email });
  });

  router.post('/login', (req, res) => {
    const { email, password } = req.body;
 
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return res.status(400).json({ message: "Invalid login" });

    res.json({ id: user.id, name: user.name, email });
  });

  return router;
};
