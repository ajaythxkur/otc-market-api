import mongoose from "mongoose";
import { MONGO_URL } from "../utils/env";

const connectDB = () => {
    mongoose.connect(MONGO_URL)
        .then(()=>console.log("[mongo]: Connection established"))
        .catch((error)=>console.log(`[mongo]: Connection failed`));
}

export default connectDB;