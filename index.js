const express = require('express');
const app = express();
require("dotenv").config();
const inventoryDB = require('./config/db');
const routes = require('./routes/inventory.routes')
const morgan = require('morgan');
const port = process.env.PORT || 3000;




app.use(express.json());
app.use(morgan('dev'));

app.get('/' , (req , res) =>{
    res.send("Hello world");
})


app.use('/api/users' ,routes);


app.listen(port, () => {
    inventoryDB();
    console.log(`Server is running at http://localhost:${port}`);
})