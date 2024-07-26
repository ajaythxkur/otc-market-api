import { AnchorProvider, Idl, Program, setProvider, Wallet, web3 } from "@coral-xyz/anchor"
import { PremarketProgram } from "../contracts/premarket_types";
import IDL from "../contracts/idl.json";
export class SolanaPremarket {
    program: Program<PremarketProgram>;
    constructor(connection: web3.Connection, wallet: Wallet){
        const provider = new AnchorProvider(connection, wallet, { commitment: "confirmed" });
        setProvider(provider);
        const program: any = new Program(IDL as Idl);
        this.program = program as Program<PremarketProgram>
    }
}