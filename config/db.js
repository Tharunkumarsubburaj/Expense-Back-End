const mongoose = require('mongoose');
require('dotenv').config();

const createDB = async () => {
    try {
        mongoose.connect(process.env.mongooseURL);
        console.log("Mongodb Serever Connected Successfully");
    } catch (error) {
        console.log("Connection Error:", error);
    }
}
module.exports = createDB;