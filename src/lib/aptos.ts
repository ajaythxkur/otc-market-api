import { Account, Aptos, AptosConfig, Ed25519PrivateKey, MoveStructId, Network, } from "@aptos-labs/ts-sdk";
import { APTOS_SECRET_KEY } from "../utils/env";
import { ABI } from "../utils/ABI";
import dayjs from "dayjs";
import _ from "lodash";
const account = Account.fromPrivateKey({ privateKey: new Ed25519PrivateKey(APTOS_SECRET_KEY) })
const resourceAddr = account.accountAddress;
const FEE_DENOMINATOR = Math.pow(10, 4);
export class AptosPremarket {
    aptos: Aptos;
    constructor(rpcUrl: string) {
        const aptosConfig = new AptosConfig({ network: Network.MAINNET })
        this.aptos = new Aptos(aptosConfig);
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
                sender: account.accountAddress,
                data: {
                    function: `${ABI.address}::premarket::create_config`,
                    typeArguments: [],
                    functionArguments: [feeWallet, fee_settle.toString(), fee_cancel.toString()],
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            return { done: true, data: { onChainId: ABI.address, txHash: response.hash } }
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
                sender: account.accountAddress,
                data: {
                    function: `${ABI.address}::premarket::update_config`,
                    typeArguments: [],
                    functionArguments: [feeWallet, fee_settle, fee_cancel],
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: account, transaction: rawTxn });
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
            const resourceType: MoveStructId = `${ABI.address}::premarket::Controller`;
            type Controller = { token_counter: string };
            const resource = await this.aptos.getAccountResource<Controller>({ accountAddress: resourceAddr, resourceType });
            const tokenId = Number(resource.token_counter) + 1;

            const rawTxn = await this.aptos.transaction.build.simple({
                sender: account.accountAddress,
                data: {
                    function: `${ABI.address}::premarket::create_token`,
                    typeArguments: [],
                    functionArguments: [name, logo, symbol, website, twitter]
                }
            });
            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            return { done: true, data: { onChainId: tokenId.toString(), txHash: response.hash } };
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
            const rawTxn = await this.aptos.transaction.build.simple({
                sender: account.accountAddress,
                data: {
                    function: `${ABI.address}::premarket::update_token`,
                    typeArguments: [],
                    functionArguments: [token_id.toString(), name, logo, symbol, website, twitter, settle_duration ? settle_duration.toString() : settle_duration, fungible_asset, status]
                }
            });

            const pendingTxn = await this.aptos.signAndSubmitTransaction({ signer: account, transaction: rawTxn });
            const response = await this.aptos.waitForTransaction({ transactionHash: pendingTxn.hash });
            if (!response.success) {
                throw new Error(response.vm_status)
            }
            let data: any = {
                name,
                logo,
                symbol,
                website,
                twitter,
                settleDuration: settle_duration,
                tokenAddress: fungible_asset,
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



