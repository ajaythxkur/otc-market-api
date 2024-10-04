import { Schema, model } from "mongoose"
type P2pNetworkName = "Solana" | "Aptos" | "Movement";
type P2pNetworkType = "mainnet" | "devnet" | "testnet";
export interface IP2pNetwork {
    name: P2pNetworkName
    rpcUrl: string
    explorerUrl: string
    iconUrl: string
    chainId: number 
    type: P2pNetworkType
}

const schema = new Schema<IP2pNetwork>({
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

export const P2pNetwork = model<IP2pNetwork>("P2pNetwork", schema);