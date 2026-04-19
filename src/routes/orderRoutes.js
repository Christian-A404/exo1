const express = require('express');
const router = express.Router();

let orders = [];

// Créer commande
router.post('/', (req, res) => {
    const order = req.body;
    orders.push(order);
    res.json({ message: "Commande créée", order });
});

// Voir commandes
router.get('/', (req, res) => {
    res.json(orders);
});

module.exports = router;