import { Account, Aptos, AptosConfig, Ed25519PrivateKey, Serializer, Network, NetworkToNetworkName, Ed25519Account, Deserializer, MoveVector, U8 } from "@aptos-labs/ts-sdk";
import { APTOS_SECRET_KEY, MOVEMENT_ABI, APTOS_ABI, MOVEMENT_SECRET_KEY, MOVEMENT_INDEXER_URL } from "../utils/env";
import dayjs from "dayjs";
import _ from "lodash";
import { INetwork } from "../models/network.models";
const FEE_DENOMINATOR = Math.pow(10, 4);
export class AptosPremarket {
    aptos: Aptos;
    abi: string;
    account: Ed25519Account;
    constructor(dbNetwork: INetwork) {
        if(dbNetwork.name === "Movement"){
            const movementConfig = new AptosConfig({ network: Network.CUSTOM, fullnode: dbNetwork.rpcUrl, indexer: MOVEMENT_INDEXER_URL });
            this.aptos = new Aptos(movementConfig);
            this.abi = MOVEMENT_ABI;
            this.account = Account.fromPrivateKey({ privateKey: new Ed25519PrivateKey(MOVEMENT_SECRET_KEY) })
            return;
        }
        const network = NetworkToNetworkName[dbNetwork.type];
        const aptosConfig = new AptosConfig({ network });
        this.aptos = new Aptos(aptosConfig);
        this.account = Account.fromPrivateKey({ privateKey: new Ed25519PrivateKey(APTOS_SECRET_KEY) })
        this.abi = APTOS_ABI
    }
    async createConfig(
        feeWallet: string,
        feeSettle: number,
        feeCancel: number
    ) {
        try {
            const fee_settle = feeSettle * FEE_DENOMINATOR;
            const fee_cancel = feeCancel * FEE_DENOMINATOR;
            const rawTxn = await this.aptos.transaction.build.simple({
                sender: this.account.accountAddress,
                data: {
                    function: `${this.abi}::premarket_v2::create_config`,
                    typeArguments: [],
                    functionArguments: [feeWallet, fee_settle.toString(), fee_cancel.toString()],
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: this.account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            return { done: true, data: { onChainId: this.abi, txHash: response.hash } }
        } catch (error: any) {
            return { done: false, error: error.message }
        }
    }

    async updateConfig(
        feeWallet?: string,
        feeSettle?: number,
        feeCancel?: number,
    ){
        try {
            const fee_settle = feeSettle ? (feeSettle * FEE_DENOMINATOR).toString() : undefined;
            const fee_cancel = feeCancel ? (feeCancel * FEE_DENOMINATOR).toString() : undefined;
            const rawTxn = await this.aptos.transaction.build.simple({
                sender: this.account.accountAddress,
                data: {
                    function: `${this.abi}::premarket_v2::update_config`,
                    typeArguments: [],
                    functionArguments: [feeWallet, fee_settle, fee_cancel],
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: this.account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            return { done: true, data: _.omitBy({ feeWallet, feeSettle, feeCancel }, _.isNull) }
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
            const rawTxn = await this.aptos.transaction.build.simple({
                sender: this.account.accountAddress,
                data: {
                    function: `${this.abi}::premarket_v2::create_token`,
                    typeArguments: [],
                    functionArguments: [name, logo, symbol, website, twitter]
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: this.account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            const transaction = await this.aptos.getTransactionByHash({ transactionHash: response.hash });
            const eventType = `${this.abi}::premarket_v2::TokenEvent`;
            let onChainId: string | null = null;
            if (transaction.type === "user_transaction") {
                const event = transaction.events.find((event) => event.type === eventType);
                if (event) {
                    onChainId = event.data["object"];
                }
            }
            return { done: true, data: { onChainId, txHash: response.hash } };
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
        settle_duration?: number,
        asset?: string,
        status?: string,
    ) {
        try {
            let coin_type;
            let metadata;
            if(asset){
                const result = await this.aptos.getFungibleAssetMetadata({
                    options: {
                        where: {
                            asset_type: {
                                _in: [asset]
                            },
                        },
                    }
                });
                if(result.length > 0){
                    const coin = result[0];
                    if(coin.token_standard === "v1"){
                       coin_type = coin.asset_type;
                    }
                    if(coin.token_standard === "v2"){
                        metadata = asset;
                    }
                } else{
                    asset = undefined;
                }
            }

            if(coin_type){
                const rawTxn = await this.aptos.transaction.build.simple({
                    sender: this.account.accountAddress,
                    data: {
                        function: `${this.abi}::premarket_v2::update_token_coin_info`,
                        typeArguments: [coin_type],
                        functionArguments: [token],
                    }
                });
    
                const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: this.account, transaction: rawTxn });
                const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
                if (!response.success) {
                    throw new Error(response.vm_status)
                }
            }

            const functionArguments = [
                token,
                name,
                logo,
                symbol,
                website,
                twitter,
                settle_duration,
                status,
                undefined, // static cuz we aint using this again
                metadata
            ];
            console.log(functionArguments)
            const rawTxn = await this.aptos.transaction.build.simple({
                sender: this.account.accountAddress,
                data: {
                    function: `${this.abi}::premarket_v2::update_token`,
                    typeArguments: [],
                    functionArguments,
                }
            });

            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: this.account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            console.log(response.hash)
            let data: any = {
                name,
                logo,
                symbol,
                website,
                twitter,
                settleDuration: settle_duration,
                tokenAddress: asset,
                status,
            }
            if (data.status) {
                if(data.status === "1"){
                    data.settleTime = dayjs().unix();
                    data.status = "settle"
                }
                if(data.status === "2"){
                    data.status = "cancelled"
                }
            }
            return { done: true, data: _.omitBy(data, (value) => value === null || value === undefined) }
        } catch (error: any) {
            // console.log(error)
            return { done: false, error: error.message }
        }
    }
}



