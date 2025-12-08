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
router.get('./inventoryById', inventoryById);
router.get('/searchByName', searchByName);
router.get('/searchByCategory', searchByCategory);
router.delete('/deleteInventory' , deleteInventory);
router.put('/updateInventory', updateInventory);

module.exports = router;

