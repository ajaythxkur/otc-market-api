import { z } from "zod";

export const addAndUpdateNetworkSchema = z.object({
    name: z.string(),
    chainId: z.number(),
    isMainnet: z.boolean(),
    icon: z.string(),
    explorerUrl: z.string(),
    url: z.string()
}) 

export const addAndUpdateConfigSchema = z.object({
    networkId: z.string(),
    feeWallet: z.string(),
    feeSettle: z.number(),
    feeCancel: z.number(),
    hash: z.string()
});

export const addAndUpdateTokenSchema = z.object({
    name: z.string(),
    logo: z.string(),
    symbol: z.string(),
    identifier: z.string(), 
    hash: z.string(),
});

export const addTokenSchema = z.object({
    configId: z.string(),
    name: z.string(),
    logo: z.string(),
    symbol: z.string(),
    identifier: z.string(), 
    hash: z.string()
});

