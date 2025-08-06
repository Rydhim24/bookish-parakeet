const mongoose = require('mongoose');

const MONGO_URI = "mongodb+srv://admin:admin@riddhimacluster.m8cyho5.mongodb.net/Sharda?retryWrites=true&w=majority&appName=RiddhimaCluster";
const mongoDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}

module.exports = mongoDB;