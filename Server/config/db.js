import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const url = process.env.MONGO_DB_URL;
const database = process.env.DB_NAME;

const connectDB = async () => {
    try {
        await mongoose.connect(url, {
            dbName: database,
        });
         console.log("...........MongoDB Connected.........");
    } catch (err) {
        console.error("MongoDB Connection Error:", err);
        throw err;
    }
};

export default connectDB;