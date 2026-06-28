const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Standard connection string ke liye ye options stable rehte hain
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;