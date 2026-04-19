const express = require('express');
const router = express.Router();

let products = [];

// Ajouter produit
router.post('/', (req, res) => {
    const product = req.body;
    products.push(product);
    res.json({ message: "Produit ajouté", product });
});

// Lister produits
router.get('/', (req, res) => {
    res.json(products);
});

module.exports = router;