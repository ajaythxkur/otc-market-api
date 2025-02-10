import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Offer } from "../models/offer.models";
import { Token } from "../models/token.models";
import { ExToken } from "../models/exToken.models";
import { getNewOfferEmbed } from "../discord/embed";
import { Network } from "../models/network.models";
import { offerChannelId, sendChannelEmbed } from "../discord/send-embed";
import { Wallet } from "../models/wallet.models";
import { User } from "../models/user.models";
import { Order } from "../models/order.models";
import _ from "lodash";
import mongoose from "mongoose";
class OfferController {

    static async add(req: Request, res: Response) {
        try {
            const body = req.body;
            const token = await Token.findById(body.token);
            if (!token) {
                throw new Error("Incorrect token id")
            };
            const network = await Network.findById(token.network);
            if (!network) {
                throw new Error("Incorrect network id in token")
            }
            const exToken = await ExToken.findById(body.exToken);
            if (!exToken) {
                throw new Error("Incorrect ex token id")
            }

            const remaining = {
                config: token.config,
                network: token.network,
            }
            const offer = new Offer({ ...body, ...remaining });
            await offer.save();
            const embed = getNewOfferEmbed({
                offerType: offer.offerType,
                usdtPrice: offer.usdtPrice,
                amount: offer.amount,
                exTokenSymbol: exToken.symbol,
                onChainId: offer.onChainId,
                txHash: offer.txHash,
                token: body.token,
                logo: token.logo,
                explorerUrl: network.explorerUrl,
                symbol: token.symbol
            });
            await sendChannelEmbed(embed, offerChannelId);
            res.json({ message: "Offer created successfully" })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async cancel(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const offer = await Offer.findById(id);
            if (!offer) {
                throw new Error("Incorrect offer id")
            }
            offer.status = "cancelled";
            await offer.save();
            res.json({ message: "Offer cancelled successfully" });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response) {
        try {
            const condition: { [key: string]: any } = {};
            if (req.query.token) {
                condition.token = req.query.token;
            }
            if (req.query.status) {
                condition.status = req.query.status;
            }
            const offers = await Offer.find(condition)
            res.json({ message: "All offers fetched successfully", data: offers })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response) {
        try {
            const id = req.params.id;
            const offer = await Offer.findById(id).populate("token").populate("network")
            if (!offer) {
                throw new Error("Incorrect offer id")
            };
            res.json({ message: "Offer fetched successfully", data: offer })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getTokenOffer(req: Request, res: Response) {
        try {
            const { token, status, extraStatus } = req.query;
            const offset = parseInt(req.query.offset as string) || 0;
            const limit = parseInt(req.query.limit as string) || 10;
            const offerType = req.query.offerType as string || "buy";
            let condition: any = { };
            if (token) {
                condition.token = token
            }
            if (status && extraStatus) {
                condition.$or = [{status},{status:extraStatus}]
            }
            condition.offerType = offerType;
            const offers = await Offer.find(condition, "_id token usdtPrice exTokenPrice exToken amount status filledAmount offerType isFullMatch userAddress createdAt onChainId").sort({ createdAt: -1 }).skip(offset).limit(limit).populate({ path: "exToken", model: "ExToken", select: "_id symbol iconUrl tokenAddress" })
            
            res.json({ data: offers })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getUserOffer(req: Request, res: Response) {
        try {
            let address = req.params.address;
            let condition = [{ userAddress: address }];
            let orderCondition = [{ buyer: address }, { seller: address }]
            let wallet = await Wallet.findOne({ address });
            if (wallet) {
                let user = await User.findById(wallet.user);
                if (user) {
                    let wallets = await Wallet.find({ user: user.id });
                    let newCondition = []
                    let newOrderCondition = []
                    for (const wall of wallets) {
                        newCondition.push({ userAddress: wall.address });
                        newOrderCondition.push({ buyer: address });
                        newOrderCondition.push({ seller: address });
                    }
                    condition = newCondition
                    orderCondition = newOrderCondition
                }
            }
            let orders = await Order.find({ $or: orderCondition }, "_id offer");
            let offers = await Offer.find({ $or: condition }, "_id");
            let offersAsOfferId = _.map(offers, (offer) => offer.id.toString())
            let offerIdFromOrders = _.map(orders, (order) => order.offer.toString());
            let combinedIds = offerIdFromOrders.concat(offersAsOfferId)
            // let offerIds = _.map(_.uniqWith(combinedIds, _.isEqual), (v) => { return { _id: new mongoose.Types.ObjectId(v) } });
            let offerIds = _.map(_.uniqWith(combinedIds, _.isEqual), (v) => new mongoose.Types.ObjectId(v) );
            
            const userOffers = await Offer.aggregate([
                { $match: { _id: { $in: offerIds }, token: new mongoose.Types.ObjectId(req.query.token as string) } },
                {
                    $lookup: {
                        from: "orders",
                        localField: "_id",
                        foreignField: "offer",
                        as: "relatedOrders"
                    }
                },
                {
                    $addFields: {
                        settleCount: {
                            $size: {
                                $filter: {
                                    input: "$relatedOrders",
                                    as: "order",
                                    cond: { $eq: ["$$order.status", "settled"] }
                                }
                            }
                        },
                        totalOrdersCount: { $size: "$relatedOrders" }
                    }
                },
                {
                    $project: {
                        "offerType": 1,
                        "usdtPrice": 1,
                        "amount": 1,
                        "exTokenPrice": 1,
                        "filledAmount": 1,
                        "status": 1,
                        "isFullMatch": 1,
                        "onChainId": 1,
                        "txHash": 1,
                        "userAddress": 1,
                        "settleCount": 1,
                        "totalOrdersCount": 1,
                        "exToken": 1
                    }
                },
                {
                    $lookup: {
                        from: "extokens",
                        localField: "exToken",
                        foreignField: "_id",
                        as: "exToken"
                    }
                },
                {
                    $unwind: "$exToken"
                },
                {
                    $project: {
                        "_id": 1,
                        "offerType": 1,
                        "usdtPrice": 1,
                        "amount": 1,
                        "exTokenPrice": 1,
                        "filledAmount": 1,
                        "status": 1,
                        "isFullMatch": 1,
                        "onChainId": 1,
                        "txHash": 1,
                        "userAddress": 1,
                        "settleCount": 1,
                        "totalOrdersCount": 1,
                        "exToken._id": 1,
                        "exToken.symbol": 1,
                        "exToken.iconUrl": 1,
                        "exToken.tokenAddress": 1
                    }
                }
            ]);
            res.json({ data: userOffers })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async galxeCheck(req: Request, res: Response) {
        try {
            const { address, chain, minCount } = req.query;
            if(!address){
                throw new Error("Address not found")
            }
            const userAddress = address.toString().toLowerCase()
            const min = Number(minCount);
            const network = await Network.findOne({ name: chain });
            if(!network){
                throw new Error("Network not found")
            }
            const activeOffersCount = await Offer.countDocuments({ network: network.id, userAddress });
            if(activeOffersCount < min){
                throw new Error("Task not completed")
            }
            return res.json({ data: { is_ok: true }})
        } catch (error: any) {
            console.log(`[galxe]: ${error.message}`)
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ data: { is_ok: false } })
        }
    }
}

export default OfferController;