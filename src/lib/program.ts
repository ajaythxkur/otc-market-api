import { AnchorProvider, Program, web3, Wallet, setProvider, Idl } from "@coral-xyz/anchor";
import { PremarketProgram } from "../types/premarket_types";
import { SOLANA_SECRET_KEY } from "../utils/env";
import * as bs58 from "bs58";
import IDL from "../utils/idl.json";
import _ from "lodash";
import { BN } from "bn.js"

export const TokenStatusConvertor = {
    "active": { active: {} },
    "settle": { settle: {} },
    "cancelled": { cancelled: {} }
}
export class AnchorPremarket {
    program: Program<PremarketProgram>;
    pubkey: web3.PublicKey;
    connection: web3.Connection;
    configPda: web3.PublicKey;
    constructor(endpoint: string) {
        const connection = new web3.Connection(endpoint);
        const keypair = web3.Keypair.fromSecretKey(bs58.default.decode(
            SOLANA_SECRET_KEY
        ))
        const wallet = new Wallet(keypair);
        const provider = new AnchorProvider(connection, wallet);
        setProvider(provider);
        const pg: any = new Program(IDL as Idl);
        this.program = pg as Program<PremarketProgram>;
        this.pubkey = wallet.publicKey; // user pubkey
        this.connection = connection;
        this.configPda = web3.PublicKey.findProgramAddressSync(
            [Buffer.from("config"), this.pubkey.toBuffer()],
            this.program.programId
        )[0];
    }

    async createConfig(
        feeWallet: string,
        feeSettle: number,
        feeCancel: number
    ) {
        try {
            const fee_wallet = new web3.PublicKey(feeWallet);
            const sig = await this.program.methods.createConfig(feeSettle, feeCancel, fee_wallet).accounts({
                config: this.configPda,
                authority: this.pubkey,
                systemProgram: web3.SystemProgram.programId
            }).rpc();
            await this.connection.confirmTransaction(sig, "finalized");
            return { done: true, data: { onChainId: this.configPda.toBase58(), txHash: sig } };
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }

    async updateConfig(
        feeWallet?: string,
        feeSettle?: number,
        feeCancel?: number,
    ) {
        try {
            const fee_wallet = feeWallet ? new web3.PublicKey(feeWallet) : null;
            const fee_settle = feeSettle ?? null;
            const fee_cancel = feeCancel ?? null;
            const sig = await this.program.methods.updateConfig(fee_settle, fee_cancel, fee_wallet).accounts({
                config: this.configPda,
                authority: this.pubkey,
            }).rpc();
            await this.connection.confirmTransaction(sig, "finalized");
            return {
                done: true, data: _.omitBy({
                    feeWallet: fee_wallet,
                    feeSettle: fee_settle,
                    feeCancel: fee_cancel
                }, _.isNull)
            };
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }

    async createToken(
        name: string,
        logo: string,
        symbol: string,
        website?: string,
        twitter?: string,
    ) {
        try {
            const configAccount = await this.program.account.config.fetch(this.configPda);;
            const tokenPda = web3.PublicKey.findProgramAddressSync(
                [Buffer.from("token_config"), this.configPda.toBuffer(), new BN(Number(configAccount.lastTokenId) + 1).toArrayLike(Buffer, "le", 8)],
                this.program.programId
            )[0];
            const sig = await this.program.methods.createTokenConfig(name, logo, symbol, website ?? null, twitter ?? null).accounts({
                config: this.configPda,
                tokenConfig: tokenPda,
                authority: this.pubkey,
                systemProgram: web3.SystemProgram.programId
            }).rpc();
            await this.connection.confirmTransaction(sig, "finalized");
            return { done: true, data: { onChainId: tokenPda.toBase58(), txHash: sig } }
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }

    async updateToken(
        token: string,
        name?: string,
        logo?: string,
        symbol?: string,
        website?: string,
        twitter?: string,
        settleDuration?: number,
        tokenAddress?: string,
        status?: string,
        startsAt?: number,
    ) {
        try {
            const tokenPda = new web3.PublicKey(token);
            const tokenAccount = await this.program.account.tokenConfig.fetch(tokenPda);
            const tokenStatus = status ? TokenStatusConvertor[status as keyof typeof TokenStatusConvertor] : null
            const sig = await this.program.methods.updateTokenConfig(
                tokenAccount.id,
                settleDuration ? new BN(settleDuration) : null,
                tokenAddress ? new web3.PublicKey(tokenAddress) : null,
                tokenStatus,
                startsAt ? new BN(startsAt) : null,
                name ?? null,
                logo ?? null,
                symbol ?? null,
                website ?? null,
                twitter ?? null
            ).accounts({
                config: tokenAccount.config,
                tokenConfig: tokenPda,
                authority: this.pubkey,
            }).rpc();
            await this.connection.confirmTransaction(sig, "finalized");
            let extra: any = {};
            if (status === "settle") {
                const tokenAcc = await this.program.account.tokenConfig.fetch(tokenPda);
                extra.settleTime = Number(tokenAcc.settleTime);
            }
            return {
                done: true, data: {
                    ..._.omitBy({
                        name,
                        logo,
                        symbol,
                        website,
                        twitter,
                        settleDuration,
                        tokenAddress,
                        status,
                        startsAt,
                    }, _.isNull), ...extra
                }
            }
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }


}