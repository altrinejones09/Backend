const mongoose = require('mongoose');

const connection = async () => {
    try {
        await mongoose.connect(process.env.MONGODBURL);
        console.log("MongoDB Connected Successfully");
    }
    catch (err) {
        console.log("MongoDB Connection Error:", err);
    }
};

module.exports = connection;