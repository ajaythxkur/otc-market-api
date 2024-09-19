import { Schema, model } from "mongoose"
type NetworkName = "Solana" | "Aptos" | "Movement";
type NetworkType = "mainnet" | "devnet" | "testnet";
export interface INetwork {
    name: NetworkName
    rpcUrl: string
    explorerUrl: string
    iconUrl: string
    chainId: number 
    type: NetworkType
}

const networkSchema = new Schema<INetwork>({
    name: {
        type: String,
        required: [true, "Network name should not be empty"],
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
    chainId: {
        type: Number,
        required: [true, "Chain id is required"]
    },
    type: {
        type: String,
        required: [true, "Network type is required"]
    },

}, { timestamps: true });

export const Network = model<INetwork>("Network", networkSchema);