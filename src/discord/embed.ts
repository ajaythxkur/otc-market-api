import { EmbedBuilder } from "discord.js";
import { getRandomColor } from "./color";
import { FRONTEND_URI } from "../utils/env";
interface TokenProps {
    name: string
    symbol: string
    logo: string
    onChainId: string
    chain: string
}
export const getTokenEmbed = ({ name, symbol, logo, onChainId, chain }: TokenProps): EmbedBuilder => {
    return new EmbedBuilder()
        .setTitle(`A new token has arrived in premarket`)
        .setDescription(`${symbol} is now available for trading`)
        .setURL(`${FRONTEND_URI}/premarket/${onChainId}`).setImage(logo)
        .addFields([
            { name: "Name", value: `${name}`, inline: true },
            { name: "Chain", value: `${chain}`, inline: true },
        ])
        .setColor(getRandomColor());
}
interface NewOfferProps {
    offerType: "buy" | "sell"
    usdtPrice: number 
    amount: number
    exTokenSymbol: string 
    onChainId: string 
    txHash: string
    token: string
    logo: string 
    symbol: string
    explorerUrl: string
}
export const getNewOfferEmbed = ({ offerType, usdtPrice, amount, exTokenSymbol, onChainId, txHash, token, logo, symbol, explorerUrl }: NewOfferProps): EmbedBuilder => {
    return new EmbedBuilder()
        .setTitle(`New offer on ${symbol}`)
        .setDescription(`A ${offerType} offer has been added`)
        .setURL(`${FRONTEND_URI}/premarket/${token}?offer=${onChainId}`).setImage(logo)
        .addFields([
            { name: "Amount", value: `${amount}`, inline: true },
            { name: "Price", value: `${usdtPrice} ${exTokenSymbol}`, inline: true },
            { name: "Txn", value: `[View](${explorerUrl}${txHash})`, inline: true }
        ])
        .setColor(getRandomColor());
}
