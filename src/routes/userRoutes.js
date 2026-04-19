const express = require('express');
const router = express.Router();

let users = [];

// Créer utilisateur
router.post('/', (req, res) => {
    const user = req.body;
    users.push(user);
    res.json({ message: "Utilisateur créé", user });
});

// Voir utilisateurs
router.get('/', (req, res) => {
    res.json(users);
});

module.exports = router;