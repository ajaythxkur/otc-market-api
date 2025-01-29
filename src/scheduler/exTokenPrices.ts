import cron from "node-cron";
import { Network } from "../models/network.models";
import _ from "lodash";
import { RestClient, TokenPricesRequest } from "@hellomoon/api";
import { HELLO_MOON_BEARER } from "../utils/env";
import { ExToken } from "../models/exToken.models";
import axios from "axios"
// TURN ON WHILE GOING LIVE ON MAINNET
cron.schedule("* * 1 * * *", () => {
    getSolanaTokenPrices()
    getAptosPrice()
})

export const getSolanaTokenPrices = async() => {

    try {
        console.log(`[Solana Prices]: Fetching start!!`)
        const client = new RestClient(HELLO_MOON_BEARER);
        
        const network = await Network.findOne({ name: "Solana" });
        if(!network){
            throw new Error("No network");
        }
        const exTokens = await ExToken.find({ network: network.id });
        const tokenAddresses = _.map(exTokens, token => token.tokenAddress);
        const response = await client.send(new TokenPricesRequest({
            granularity: "ONE_HOUR",
            mint: tokenAddresses,
            pagination: {
                limit: 20,
                offset: 0
            }
        }));
        _.forEach(response.data, async(item) => {
            await ExToken.updateOne({ tokenAddress: item.mint }, { pricePerUsdt: item.price })
        });

    } catch (error: any) {
        console.log(`[Solana prices]: fetch failed ${error.message}`)
    }
}

export async function getAptosPrice(){
    try {
        console.log(`[Aptos Prices]: Fetching start!!`)
        const network = await Network.findOne({ name: "Aptos" });
        if(!network){
            throw new Error("No network");
        }
        const response = await axios.get("https://api.binance.com/api/v3/ticker/price?symbol=APTUSDT");
        await ExToken.updateOne({ symbol: "APT"}, { pricePerUsdt: response.data.price * Math.pow(10, 6) })
    } catch (error: any) {
        console.log(`[Aptos prices]: fetch failed ${error.message}`)
    }
}

export async function getMovementPrice(){
    try {
        console.log(`[Movement Prices]: Fetching start!!`)
        const network = await Network.findOne({ name: "Movement" });
        if(!network){
            throw new Error("No network");
        }
        const response = await axios.get("https://api.binance.com/api/v3/ticker/price?symbol=MOVEUSDT");
        await ExToken.updateOne({ symbol: "MOVE"}, { pricePerUsdt: response.data.price * Math.pow(10, 6) })
    } catch (error: any) {
        console.log(`[Aptos prices]: fetch failed ${error.message}`)
    }
}

getSolanaTokenPrices();
getAptosPrice()
getMovementPrice()