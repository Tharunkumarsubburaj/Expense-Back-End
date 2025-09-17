const mongoose = require('mongoose');

const userData = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    amount:{
        type: Number,
        required:true
    }
});

module.exports = mongoose.model('trakerData', userData);