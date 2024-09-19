import mongoose from "mongoose";
import { MONGO_URL } from "../utils/env";

const connectDB = () => {
    mongoose.connect(MONGO_URL)
        .then(async () => {
            const indexes = await mongoose.connection.collection('extokens').indexes();
            const indexes_config = await mongoose.connection.collection('configs').indexes();
            await mongoose.connection.collection('extokens').dropIndex('tokenAddress');
            await mongoose.connection.collection('configs').dropIndex('onChainId');
            await mongoose.connection.collection('networks').updateMany(
                {},
                {
                    $set: {
                        chainId: 1,
                        type: "mainnet"
                    }
                }
            );

        })
        .catch((error) => console.log(`[mongo]: Connection failed ${error.message}`));
}

export default connectDB;