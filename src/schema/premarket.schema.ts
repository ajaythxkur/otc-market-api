import { z } from "zod";

export const addNetworkSchema = z.object({
    name: z.string(),
    rpcUrl: z.string(),
    explorerUrl: z.string(),
    iconUrl: z.string(),
    chainId: z.number(),
    type: z.string(),
}) 

export const updateNetworkSchema = addNetworkSchema;

export const addConfigSchema = z.object({
    network: z.string(),
    feeWallet: z.string(),
    feeSettle: z.number(),
    feeCancel: z.number(),
})

export const updateConfigSchema = z.object({
    feeWallet: z.string(),
    feeSettle: z.number(),
    feeCancel: z.number(),
    txHash: z.string(),
})

export const addTokenSchema = z.object({
    config: z.string(),
    name: z.string(),
    logo: z.string(),
    symbol: z.string(),
});

export const addExTokenSchema = z.object({
    network: z.string(),
    name: z.string(),
    symbol: z.string(),
    iconUrl: z.string(),
    tokenAddress: z.string(),
    tokenDecimals: z.number()
});

export const addOfferSchema = z.object({
    token: z.string(),
    exToken: z.string(),
    userAddress: z.string(),
    usdtPrice: z.number(),
    exTokenPrice: z.number(),
    amount: z.number(),
    offerType: z.string(),
    onChainId: z.string(),
    txHash: z.string(),
})

export const addOrderSchema = z.object({
    offer: z.string(), 
    buyer: z.string(),
    seller: z.string(),
    amount: z.number(),
    orderType: z.string(),
    status: z.string(),
    onChainId: z.string(),
    txHash: z.string(),
})

export const linkWalletSchema = z.object({
    primaryAddr: z.string(),
    secAddr: z.string(),
    primaryNetwork: z.string(),
    secNetwork: z.string(),
})