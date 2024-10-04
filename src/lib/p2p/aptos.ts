import { Account, Aptos, AptosConfig, Ed25519PrivateKey, Serializer, Network, NetworkToNetworkName, Ed25519Account, Deserializer, MoveVector, U8 } from "@aptos-labs/ts-sdk";
import { MOVEMENT_INDEXER_URL, P2P_APTOS_ABI, P2P_APTOS_SECRET_KEY, P2P_MOVEMENT_ABI, P2P_MOVEMENT_SECRET_KEY } from "../../utils/env";
import _ from "lodash";
import { IP2pNetwork } from "../../models/p2p-networks.models";
const FEE_DENOMINATOR = Math.pow(10, 4);
export class AptosP2p {
    aptos: Aptos;
    abi: string;
    account: Ed25519Account;
    constructor(dbNetwork: IP2pNetwork) {
        if(dbNetwork.name === "Movement"){
            const movementConfig = new AptosConfig({ network: Network.CUSTOM, fullnode: dbNetwork.rpcUrl, indexer: MOVEMENT_INDEXER_URL });
            this.aptos = new Aptos(movementConfig);
            this.abi = P2P_MOVEMENT_ABI;
            this.account = Account.fromPrivateKey({ privateKey: new Ed25519PrivateKey(P2P_MOVEMENT_SECRET_KEY) })
            return;
        }
        const network = NetworkToNetworkName[dbNetwork.type];
        const aptosConfig = new AptosConfig({ network });
        this.aptos = new Aptos(aptosConfig);
        this.account = Account.fromPrivateKey({ privateKey: new Ed25519PrivateKey(P2P_APTOS_SECRET_KEY) })
        this.abi = P2P_APTOS_ABI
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
                    function: `${this.abi}::P2P::create_config`,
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
                    function: `${this.abi}::P2P::update_config`,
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
}



