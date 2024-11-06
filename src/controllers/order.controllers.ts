import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Offer } from "../models/offer.models";
import { Order } from "../models/order.models";
import { LegendPoints } from "../models/legendPoints.models";
import { Wallet } from "../models/wallet.models";
import { User } from "../models/user.models";
import { Schema } from "mongoose";
import { getNewOrderEmbed, getOrderSettleEmbed } from "../discord/embed";
import { Token } from "../models/token.models";
import { ExToken } from "../models/exToken.models";
import { Network } from "../models/network.models";
import { sendUserEmbed } from "../discord/send-embed";
import { Config } from "../models/config.models";

async function giveLegendsPoints(points: number, buyer: string, seller: string, network: Schema.Types.ObjectId) {
    let buyerWallet = await Wallet.findOne({ address: buyer });
    let sellerWallet = await Wallet.findOne({ address: seller });
    if (!buyerWallet) {
        console.log("inside buyer wallet")
        const user = new User({ discordNotification: false });
        await user.save();
        const wallet = new Wallet({ user: user.id, address: buyer, network });
        await wallet.save();
        const lp = new LegendPoints({ userId: user.id, points });
        await lp.save()
    } else {
        console.log("inside exists buyer wallet")
        let user = await User.findById(buyerWallet.user);
        if(user){
            let lp = await LegendPoints.findOne({ userId: user.id });
            if (!lp) {
                const newLp = new LegendPoints({ userId: user.id, points });
                await newLp.save();
            } else {
                lp.points = lp.points + points;
                await lp.save();
            }
        }
        
    }
    if (!sellerWallet) {
        console.log("inside seller wallet")
        const user = new User({ discordNotification: false });
        await user.save();
        const wallet = new Wallet({ user: user.id, address: buyer, network });
        await wallet.save();
        const lp = new LegendPoints({ userId: user.id, points });
        await lp.save()
    } else {
        console.log("inside exists seller wallet")

        let user = await User.findById(sellerWallet.user);
        if(user){
            let lp = await LegendPoints.findOne({ userId: user.id });
            if (!lp) {
                const newLp = new LegendPoints({ userId: user.id, points });
                await newLp.save();
            } else {
                lp.points = lp.points + points;
                await lp.save();
            }
        }
        
    }
}
class OrderController {
    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const offer = await Offer.findById(body.offer).populate({
                path: "token",
                model: Token,
                select: "_id name logo symbol"
            }).populate({
                path: "exToken",
                model: ExToken,
                select: "_id name symbol iconUrl"
            }).populate({
                path: "network",
                model: Network,
            });
            if (!offer) {
                throw new Error("Incorrect offer id")
            };
            let newFilledAmount = offer.filledAmount + body.amount;
            if (newFilledAmount === offer.amount) {
                offer.status = "filled"
            }
            offer.filledAmount = newFilledAmount;
            await offer.save();
            const order = new Order({ ...body, token: offer.token });
            await order.save();
            const network = await Network.findById(offer.network)
            if(network && network.name !== "Movement"){
                let points = Math.round(offer.usdtPrice * order.amount);
                await giveLegendsPoints(points, body.buyer, body.seller, offer.network);
            }
           
            //sending discord messages
            const wallet = await Wallet.findOne({ address: offer.userAddress });
            if(wallet){
                const user = await User.findById(wallet.user);
                if(user && user.discordId){
                    const token = await Token.findById(offer.token);
                    const exToken = await ExToken.findById(offer.exToken);
                    const network = await Network.findById(token?.network);
                    if(token && exToken && network){
                        const embed = getNewOrderEmbed({
                            offerType: body.orderType,
                            usdtPrice: offer.usdtPrice,
                            amount: body.amount,
                            exTokenSymbol: exToken.symbol,
                            onChainId: offer.onChainId,
                            txHash: offer.txHash,
                            token: body.token,
                            logo: token.logo,
                            explorerUrl: network.explorerUrl,
                            symbol: token.symbol
                        });
                        await sendUserEmbed(embed, user.discordId.toString());
                    }
                }
            }
            res.json({ message: "Order created successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async settle(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const order = await Order.findById(id);
            if (!order) {
                throw new Error("Incorrect order id")
            };
            order.status = "settled";
            await order.save();
            const wallet = await Wallet.findOne({ address: order.buyer });
            if(wallet){
                const user = await User.findById(wallet.user);
                if(user && user.discordId){
                    const offer = await Offer.findById(order.offer);
                    if(offer){
                        const token = await Token.findById(offer.token);
                        const exToken = await ExToken.findById(offer.exToken);
                        // const network = await Network.findById(offer.network);
                        if(token && exToken){
                            const embed = getOrderSettleEmbed({ userAddress: order.buyer, onChainOfferId: offer.onChainId, token: token.id, symbol: token.symbol });
                            await sendUserEmbed(embed, user.discordId.toString());
                        }
                    }
                }
            }
            res.json({ message: "Order settled successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async claim(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const order = await Order.findById(id);
            if (!order) {
                throw new Error("Incorrect order id")
            };
            order.status = "claimed";
            await order.save();
            res.json({ message: "Order claimed successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async cancel(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const order = await Order.findById(id);
            if (!order) {
                throw new Error("Incorrect order id")
            };
            order.status = "cancelled";
            await order.save();
            res.json({ message: "Order cancelled successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const orders = await Order.find();
            res.json({ message: "All offers fetched successfully", data: orders })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const { count } = req.query;
            let limit = 15;
            if(count) {
                limit = Number(count);
            }
            const id = req.params.id;
            const order = await Order.findById(id).limit(limit).populate("offer");
            if (!order) {
                throw new Error("Incorrect order id")
            };
            res.json({ message: "Order fetched successfully", data: order })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getTokenOrder(req: Request, res: Response) {
        try {
            const { token, count } = req.query;
            let limit = 15;
            if(count){
                limit = Number(count)
            }
            const orders = await Order.find({ token }, "_id token buyer seller amount orderType txHash createdAt").limit(limit).sort({ createdAt: -1 }).populate({
                path: "offer",
                model: "Offer",
                select: "_id usdtPrice exTokenPrice exToken",
                populate: {
                    path: "exToken",
                    model: "ExToken",
                    select: "_id symbol iconUrl"
                }
            })
            res.json({ data: orders })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getOrderByOffer(req: Request, res: Response) {
        try {
            const offer = req.params.offer;
            const orders = await Order.find({ offer }, "_id token buyer seller amount orderType txHash createdAt status onChainId")
            res.json({ data: orders })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async galxeCheck(req: Request, res: Response) {
        try {
            const { address, chain, type, minCount } = req.query;
            if(!address){
                throw new Error("Address not found")
            }
            const userAddress = address.toString().toLowerCase()
            const min = Number(minCount);
            // const network = await Network.findOne({ name: chain });
            // if(!network){
            //     throw new Error("Network not found")
            // }
            // const config = await Config.findOne({ network });
            // if(!config){
            //     throw new Error("Config not found")
            // }
            const condition: { [key: string]: any } = {}
            if(type === "buy"){
                condition.buyer = userAddress;
            }
            if(type === "sell"){
                condition.seller = userAddress;
            }
            const count = await Order.countDocuments(condition);
            if(count < min){
                throw new Error("Task not completed")
            }
            return res.json({ data: { is_ok: true }});

        } catch (error: any) {
            console.log(`[galxe]: ${error.message}`)
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ data: { is_ok: false } })
        }
    }
    static async galxeSettleCheck(req: Request, res: Response) {
        try {
            const { address, chain } = req.query;
            if(!address){
                throw new Error("Address not found")
            }
            const userAddress = address.toString().toLowerCase()
            const min = 3;
            const network = await Network.findOne({ name: chain });
            if(!network){
                throw new Error("Network not found")
            }
            const condition: { [key: string]: any } = {
                network: network.id,
                seller: userAddress,
                status: "settled"
            }
            const count = await Order.countDocuments(condition);
            if(count < min){
                throw new Error("Task not completed")
            }
            return res.json({ data: { is_ok: true }});

        } catch (error: any) {
            console.log(`[galxe]: ${error.message}`)
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ data: { is_ok: false } })
        }
    }
}

export default OrderController;