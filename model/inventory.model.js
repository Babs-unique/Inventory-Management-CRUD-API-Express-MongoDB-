const mongoose = require('mongoose');


const inventorySchema = new mongoose.Schema({
    productName: String,
    quantity: Number,
    price: Number,
    description: String,
    category: String
},
{timestamps : true},
{versionKey : false}
)

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;