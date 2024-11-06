import { ExToken } from "../models/exToken.models";
import axios from "axios";
async function fetchPrices() {
    try{
        const tokenList = await ExToken.find();
        const exTokens = tokenList.map((data) => {
            return data.tokenAddress;
        });
        const params = exTokens.join(",")
        const end_point = `https://api.dexscreener.com/latest/dex/tokens/${params}`
        const response = await axios.get(end_point);
        
        
    } catch(error: any) {
        console.log(`[Error]: error fetching price: ${error.message}`)
    }
}

fetchPrices()