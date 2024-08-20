import { Schema, model } from "mongoose"
type NetworkName = "Solana" | "Aptos";
interface INetwork {
    name: NetworkName
    rpcUrl: string
    explorerUrl: string
    iconUrl: string
}

const networkSchema = new Schema<INetwork>({
    name: {
        type: String,
        required: [true, "Network name should not be empty"],
        unique: true
    },
    rpcUrl: {
        type: String,
        required: [true, "Rpc url should not be empty"]
    },
    explorerUrl: {
        type: String,
        required: [true, "Explorer url should not be empty"]
    },
    iconUrl: {
        type: String,
        required: [true, "Icon should not be empty"],
    },
}, { timestamps: true });

export const Network = model<INetwork>("Network", networkSchema);