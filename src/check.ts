import { Wallet, web3 } from "@coral-xyz/anchor";
import { SOLANA_SECRET_KEY } from "./utils/env";
import * as bs58 from "bs58";

function check(){
    const keypair = web3.Keypair.fromSecretKey(bs58.default.decode(
        SOLANA_SECRET_KEY
    ))
    const wallet = new Wallet(keypair);
    console.log(wallet.publicKey.toBase58())
}
check()