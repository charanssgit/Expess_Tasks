const mongoose = require('mongoose');
async function connection() {
    const connection = await mongoose.connect('');    
    console.log("coonected database");
}
module.exports = connection;