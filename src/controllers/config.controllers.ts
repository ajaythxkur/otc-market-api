import { Request, Response } from "express";
import { Config } from "../models/config.models";
import { StatusCodes } from "http-status-codes";
import { Network } from "../models/network.models";
import { SolanaPremarket } from "../program/solana-premarket.program";
import { Wallet, web3 } from "@coral-xyz/anchor";
import { SOLANA_SECRET_KEY } from "../utils/env";
import _ from "lodash"
import { AptosPremarket } from "../lib/aptos";
import * as bs58 from "bs58"
class ConfigController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const network = await Network.findById(body.network);
            if(!network){
                throw new Error("Incorrect network id")
            }
            const data = {
                feeWallet: body.feeWallet,
                feeSettle: body.feeSettle,
                feeCancel: body.feeCancel
            }
            let confirmation;
            if(network.name === "Solana"){
                confirmation = await createSolanaConfig(network.rpcUrl, data);
            }
            if(network.name === "Aptos"){
                const aptos = new AptosPremarket(network.rpcUrl)
                confirmation = await aptos.createConfig(data.feeWallet, data.feeSettle, data.feeCancel);
            }
            if(!confirmation){
                throw new Error("Nothing to add")
            }
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            Object.assign(data, { network: network.id, ...confirmation.data });
            const config = new Config(data);
            await config.save();
            res.json({ message: "Config added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;

            const config = await Config.findById(id);
            if(!config){
                throw new Error("Incorrect config id")
            }
            const network = await Network.findById(config.network);
            if(!network){
                throw new Error("Incorrect network id in config")
            }
            const confirmation = await updateSolanaConfig(network.rpcUrl, config.onChainId, body);
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            await Config.findByIdAndUpdate(id, confirmation.data);
            res.json({ message: "Config updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const config = await Config.find();
            res.json({ message: "All config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const config = await Config.findOne({ _id: id });
            if(!config){
                throw new Error("Incorrect config id")
            }
            res.json({ message: "Config fetched successfully", data: config })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default ConfigController;

interface ICreateConfig {
    feeWallet: string,
    feeSettle: number,
    feeCancel: number
}
const createSolanaConfig = async(endpoint: string, data: ICreateConfig) => {
    try {
        const connection = new web3.Connection(endpoint);
        const keypair = web3.Keypair.fromSecretKey(bs58.default.decode(
            SOLANA_SECRET_KEY
        ))
        const wallet = new Wallet(keypair);
        const program = new SolanaPremarket(connection, wallet).program;
        const feeWallet = new web3.PublicKey(data.feeWallet);
        const feeSettle = data.feeSettle;
        const feeCancel = data.feeCancel;
        const configPda = web3.PublicKey.findProgramAddressSync(
            [Buffer.from("config"), wallet.publicKey.toBuffer()],
            program.programId
        )[0];
        const sig = await program.methods.createConfig(feeSettle, feeCancel, feeWallet).accounts({
            config: configPda,
            authority: wallet.publicKey,
            systemProgram: web3.SystemProgram.programId
        }).rpc();
        await connection.confirmTransaction(sig, "finalized");
        return { done: true, data: { onChainId: configPda.toBase58(), txHash: sig } }
    } catch (error: any) {
        return { done: false, error: error.message}
    }
}
interface IUpdateConfig {
    feeWallet?: string,
    feeSettle?: number,
    feeCancel?: number
}
const updateSolanaConfig = async(endpoint: string, pda: string, data: IUpdateConfig) => {
    try {
        const connection = new web3.Connection(endpoint);
        const keypair = web3.Keypair.fromSecretKey(bs58.default.decode(
            SOLANA_SECRET_KEY
        ))
        const wallet = new Wallet(keypair);
        const program = new SolanaPremarket(connection, wallet).program;
        const feeWallet = data.feeWallet ? new web3.PublicKey(data.feeWallet) : null;
        const feeSettle = data.feeSettle;
        const feeCancel = data.feeCancel;
        const configPda = new web3.PublicKey(pda);
        const sig = await program.methods.updateConfig(feeSettle ?? null, feeCancel ?? null, feeWallet).accounts({
            config: configPda,
            authority: wallet.publicKey,
        }).rpc();
        await connection.confirmTransaction(sig, "finalized");
        const returnData = {
            feeWallet: data.feeWallet,
            feeSettle: data.feeSettle,
            feeCancel: data.feeCancel
        }
        return { done: true, data: _.omitBy(returnData, _.isNull) }
    } catch (error: any) {
        return { done: false, error: error.message}
    }
}