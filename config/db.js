const mongoose = require('mongoose');

const inventoryDB = async () =>{
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database connected successfully...");
}

module.exports = inventoryDB;
