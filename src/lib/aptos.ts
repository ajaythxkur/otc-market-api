import { AptosAccount, AptosClient, HexString, Types } from "aptos";
import { APTOS_SECRET_KEY } from "../utils/env";
import { ABI } from "../utils/ABI";
const privateKeyBytes = HexString.ensure(APTOS_SECRET_KEY).toUint8Array(); // Private key is hex string
const account = new AptosAccount(privateKeyBytes);
const resourceAddr = "0xc21eef93e0188165bc9f303e7f8b7f24064db5e6981d1cd092ee4a4b84ac38af"
export class AptosPremarket {
    client: AptosClient;
    constructor(rpcUrl: string) {
        this.client = new AptosClient(rpcUrl);
    }
    async createConfig(
        feeWallet: string,
        feeSettle: number,
        feeCancel: number
    ) {
        try {
            const payload: Types.EntryFunctionPayload = {
                function: `${ABI.address}::premarket::create_config`,
                type_arguments: [],
                arguments: [feeWallet, feeSettle.toString(), feeCancel.toString()],
            };
            const rawTxn = await this.client.generateTransaction(account.address(), payload);
            const signedTransaction = await this.client.signTransaction(account, rawTxn);
            const transactionResult = await this.client.submitTransaction(signedTransaction);
            await this.client.waitForTransaction(transactionResult.hash);
            // const completedTransaction = await this.client.getTransactionByHash(transactionResult.hash);

            return { done: true, data: { onChainId: ABI.address, txHash: transactionResult.hash } }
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
            const resourceType = `${ABI.address}::premarket::Controller`;
            const resource = await this.client.getAccountResource(`${resourceAddr}`, resourceType);
            const store = resource.data as Types.MoveStructValue & { token_counter: string };
            console.log(store)
            const tokenId = Number(store.token_counter) + 1;
            const payload: Types.EntryFunctionPayload = {
                function: `${ABI.address}::premarket::create_token`,
                type_arguments: [],
                arguments: [name, logo, symbol, website, twitter],
            };
            console.log("Payload ready!!")
            const rawTxn = await this.client.generateTransaction(account.address(), payload);
            console.log("Raw txn ready!!")
            const signedTransaction = await this.client.signTransaction(account, rawTxn);
            console.log("Signed txn!!")
            const transactionResult = await this.client.submitTransaction(signedTransaction);
            console.log("Transaction complete!!")
            console.log({tokenId})
            return { done: true, data: { onChainId: tokenId.toString(), txHash: transactionResult.hash } }
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }

    async updateToken(
        token_id: string,
        name?: string,
        logo?: string,
        symbol?: string,
        website?: string,
        twitter?: string,
        settle_duration?: number,
        fungible_asset?: string,
        status?: string,
    ) {
        try {
            const payload: Types.EntryFunctionPayload = {
                function: `${ABI.address}::premarket::update_token`,
                type_arguments: [],
                arguments: [token_id, name, logo, symbol, website, twitter, settle_duration ? settle_duration.toString() : settle_duration, fungible_asset, status],
            };
            console.log("Payload ready!!")
            const rawTxn = await this.client.generateTransaction(account.address(), payload);
            console.log("Raw txn ready!!")
            const signedTransaction = await this.client.signTransaction(account, rawTxn);
            console.log("Signed txn!!")
            const transactionResult = await this.client.submitTransaction(signedTransaction);
            console.log("Transaction complete!!")
            await this.client.waitForTransaction(transactionResult.hash)
            const transaction = await this.client.getTransactionByHash(transactionResult.hash);
            console.log(transaction.hash, "update token hash")
            if (transaction.hash)
                return { done: true, data: { onChainId: 1, txHash: transactionResult.hash } }
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }
}