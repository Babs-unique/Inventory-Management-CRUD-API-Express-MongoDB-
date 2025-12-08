const Inventory = require('../model/inventory.model')




const addInventory = async(req,res) =>{
    try {
        const {productName, quantity, price, description, category} = req.body;
        if (!productName || !quantity || !price || !description || !category) {
            return res.status(400).json({Message : "All fields are required"});
        }
        const newInventory = new Inventory({
            productName,
            quantity,
            price,
            description,
            category
        })

        await newInventory.save();
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
};


const allInventory =  async(req,res) =>{
    try {
        const allInventory = await Inventory.find();
        return res.status(200).json({data : allInventory});
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
}

const inventoryById =  async(req,res)=>{
    try {
        const {id} = req.query;
        const inventoryItem =  await Inventory.findById(id);

        if(!inventoryItem){
            return res.status(404).json({Message : "Inventory item not found"});
        }

        return res.status(200).json({data: inventoryItem});
    } catch (error) {
        console.log(error);
        res.status(500).json({Message : "Internal Server Error"});
    }
}

const searchByCategory =  async(req,res) =>{
    try {
        const {category} = req.query;
        const items = await Inventory.find({category})
        if(items.length === 0){
            return res.status(404).json({Message : "No items found in this category"});
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
}

const searchByName =  async(req,res) => {
    try {
        const {searchName } = req.query;
        const items = await Inventory.findOne({searchName})

        if(!items){
            return res.status(404).json({Message : "No items found with this name"});
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
}

const updateInventory =  async(req ,res) =>{
    try {
        const { id } = req.params;
        const updateInventory = await Inventory.findByIdAndUpdate(
            id,
            {productName, quantity, price, description, category},
            {new : true}
        );

        if(!updateInventory){
            return res.status(404).json({Message : "Inventory item not found"});
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
}
const deleteInventory = async(req,res) =>{
    try {
        const {id} = req.params;
        const deleteInventory = await Inventory.findByIdAndDelete(id);

        if(!deleteInventory){
            return res.status(404).json({Message : "Inventory item not found"});
        }
        return res.status(200).json({Message : "Inventory item deleted successfully"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({Message : "Internal Server Error"});
    }
}


module.exports = {
    addInventory,
    allInventory,
    inventoryById,
    searchByName,
    searchByCategory,
    deleteInventory,
    updateInventory
}