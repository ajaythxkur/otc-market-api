import { Request, Response } from "express";
import { Token } from "../models/token.models";
import { StatusCodes } from "http-status-codes";
import { Config } from "../models/config.models";
import { Wallet, web3 } from "@coral-xyz/anchor";
import { SOLANA_SECRET_KEY } from "../utils/env";
import { SolanaPremarket } from "../program/solana-premarket.program";
import { Network } from "../models/network.models";
import { BN } from "bn.js"
import _ from "lodash";
import { getTokenEmbed } from "../discord/embed";
import { sendChannelEmbed, tokenChannelId } from "../discord/send-embed";
class TokenController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const config = await Config.findById(body.config);
            if(!config){
                throw new Error("Incorrect config id")
            }
            const network = await Network.findById(config.network);
            if(!network){
                throw new Error("Incorrect network id in config")
            }
            const confirmation = await createSolanaToken(network.rpcUrl, config.onChainId, body);
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            const token = new Token({ ...body, network: config.network, ...confirmation.data });
            await token.save();
            const embed = getTokenEmbed({
                name: token.name,
                symbol: token.symbol,
                logo: token.logo,
                onChainId: token.onChainId,
                chain: network.name
            });
            await sendChannelEmbed(embed, tokenChannelId);
            res.json({ message: "Token added successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const body = req.body;
            const token = await Token.findById(id);
            if(!token){
                throw new Error("Incorrect token id")
            }
            const network = await Network.findById(token.network);
            if(!network){
                throw new Error("Incorrect network id in token")
            }
            const confirmation = await updateSolanaToken(network.rpcUrl, token.onChainId, body);
            if(!confirmation.done){
                throw new Error(confirmation.error)
            }
            await Token.findByIdAndUpdate({ _id: id }, confirmation.data);
            res.json({ message: "Token updated successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const token = await Token.find().populate("config").populate("network");
            res.json({ message: "All tokens fetched successfully", data: token })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const token = await Token.findOne({ _id: id }).populate("config").populate("network");
            if(!token){
                throw new Error("Incorrect token id")
            }
            res.json({ message: "Token fetched successfully", data: token })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default TokenController

interface ICreateSolanaToken {
    name: string,
    logo: string,
    symbol: string,
    website?:string,
    twitter?:string
}
const createSolanaToken = async(endpoint: string, config: string, input: ICreateSolanaToken) => {
    try {
        const connection = new web3.Connection(endpoint);
        const wallet = new Wallet(SOLANA_SECRET_KEY);
        const program = new SolanaPremarket(connection, wallet).program;
        const configPda = new web3.PublicKey(config);
        const configAccount = await program.account.config.fetch(configPda);
        const tokenPda = web3.PublicKey.findProgramAddressSync(
            [Buffer.from("token_config"), configPda.toBuffer(), new BN(Number(configAccount.lastTokenId) + 1).toArrayLike(Buffer, "le", 8)],
            program.programId
        )[0];
        const sig = await program.methods.createTokenConfig(input.name, input.logo, input.symbol, input.website ?? null, input.twitter ?? null).accounts({
            config: configPda,
            tokenConfig: tokenPda,
            authority: wallet.publicKey,
            systemProgram: web3.SystemProgram.programId
        }).rpc();
        await connection.confirmTransaction(sig, "finalized");
        return { done: true, data: { onChainId: tokenPda.toBase58(), txHash: sig }}
    } catch (error:any) {
        return { done: false, error: error.message}
    }
}
interface IUpdateSolanaToken {
    name?:string 
    logo?:string
    symbol?:string
    website?:string
    twitter?:string
    settleDuration?:number
    tokenAddress?:string
    status?:string
    startsAt?: number 
}

export const TokenStatusConvertor = {
    "active": { active: {}},
    "settle": { settle: {}},
    "cancelled": { cancelled: {}}
}
const updateSolanaToken = async(endpoint: string, token: string, input: IUpdateSolanaToken) => {
    try {
        const connection = new web3.Connection(endpoint);
        const wallet = new Wallet(SOLANA_SECRET_KEY);
        const program = new SolanaPremarket(connection, wallet).program;
        const tokenPda = new web3.PublicKey(token);
        const tokenAccount = await program.account.tokenConfig.fetch(tokenPda);
        console.log("token => ", tokenAccount);
        const status = input.status ? TokenStatusConvertor[input.status as keyof typeof TokenStatusConvertor] : null 
        const sig = await program.methods.updateTokenConfig(
            tokenAccount.id,
            input.settleDuration ? new BN(input.settleDuration) : null, 
            input.tokenAddress ? new web3.PublicKey(input.tokenAddress) :  null, 
            status, 
            input.startsAt ? new BN(input.startsAt) : null,
            input.name ?? null,
            input.logo ?? null,
            input.symbol ?? null,
            input.website ?? null,
            input.twitter ?? null
        ).accounts({
            config: tokenAccount.config,
            tokenConfig: tokenPda,
            authority: wallet.publicKey,
        }).rpc();
        await connection.confirmTransaction(sig, "finalized");
        return { done: true, data:  _.omitBy(input, _.isNull) }
    } catch (error:any) {
        return { done: false, error: error.message}
    }
}