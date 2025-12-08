const express = require('express');

const router = express.Router();


const {
    addInventory,
    allInventory,
    inventoryById,
    searchByName,
    searchByCategory,
    deleteInventory,
    updateInventory
} = require('../controller/inventory.controller');



router.post('/addInventory' ,addInventory);
router.get('/allInventory',  allInventory);
router.get('/inventoryById/:id', inventoryById);
router.get('/searchByName', searchByName);
router.get('/searchByCategory', searchByCategory);
router.delete('/deleteInventory/:id' , deleteInventory);
router.put('/updateInventory/:id', updateInventory);

module.exports = router;

