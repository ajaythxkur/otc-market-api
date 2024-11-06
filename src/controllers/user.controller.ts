import { Request, Response } from "express";
import { Wallet } from "../models/wallet.models";
import { StatusCodes } from "http-status-codes";
import { User } from "../models/user.models";
import { Order } from "../models/order.models";
import _ from "lodash";
import { Network } from "../models/network.models";
import { Token } from "../models/token.models";
import { Offer } from "../models/offer.models";
import { ExToken } from "../models/exToken.models";
import mongoose from "mongoose";
import { LegendPoints } from "../models/legendPoints.models";
import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../utils/env";
class UserController {
    static async linkWallet(req: Request, res: Response) {
        try {
            const { primaryAddr, secAddr, primaryNetwork, secNetwork } = req.body;
            
            const secondaryAddressExists = await Wallet.findOne({ address: secAddr });
            if (secondaryAddressExists) {
                throw new Error("This address is already linked with an account")
            }
            const primaryAddressExist = await Wallet.findOne({ address: primaryAddr });
            let user;
            if (!primaryAddressExist) {
                user = new User();
                await user.save();
                const primaryWallet = new Wallet({ address: primaryAddr, user: user._id, network: primaryNetwork });
                await primaryWallet.save();
            } else {
                user = await User.findOne({ _id: primaryAddressExist.user });
            }
            if (!user) {
                throw new Error("Unable to create user account")
            }
            const secondaryWallet = new Wallet({ address: secAddr, user: user._id, network: secNetwork });
            await secondaryWallet.save();
            res.json({ message: "Wallets linked successfully", data: user });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getUser(req: Request, res: Response) {
        try {
            const address = req.query.address;
            const wallet = await Wallet.findOne({ address });
            if (!wallet) {
                return res.json({ data: null })
            }
            const user = await User.findById(wallet.user, "_id discordName discordId discordNotification discordAvatar");
            if (!user) {
                return res.json({ data: null })
            }
            const wallets = await Wallet.find({ user: user.id }, "_id user network address").populate({
                path: "network",
                model: Network,
                select: "_id name iconUrl"
            });
            Object.assign(user, { wallets });
            const token = jwt.sign({ id: user.id} , JWT_SECRET, {
                expiresIn: "1h"
            });
            let data = {
                _id: user.id,
                discordName: user.discordName,
                discordId: user.discordId,
                discordNotification: user.discordNotification,
                discordAvatar: user.discordAvatar,
                wallets,
                token
            }

            res.json({ data })
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async discordConnect(req: Request, res: Response) {
        try {
            const address = req.params.address;
            const body = req.body;
            const exists = await User.findOne({ discordId: body.discordId });
            if (exists) {
                throw new Error("This discord is already linked with another account")
            }
            let wallet = await Wallet.findOne({ address });
            if (!wallet) {
                const newUser = new User();
                await newUser.save();
                wallet = new Wallet({ user: newUser.id, network: body.network, address });
                await wallet.save()
            }
            const user = await User.findById(wallet.user);
            if (!user) {
                throw new Error("Something went wrong")
            }
            const avatar = `https://cdn.discordapp.com/avatars/${body.discordId}/${body.discordAvatar}.png`
            await User.findByIdAndUpdate(user.id, { discordName: body.discordName, discordAvatar: avatar, discordId: body.discordId, discordNotification: false }); // false initially
            res.json({ message: "success" });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async changeDiscordNotficationSetting(req: Request, res: Response){
        try {
            const { notification, userId } = req.body;
            const user = await User.findById(userId);
            if(!user){
                throw new Error("Incorrect user id")
            }
            user.discordNotification = notification === false ? false : true;
            await user.save();
            res.json({ message: "success" });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async disconnectDiscord(req: Request, res: Response) {
        try {
            const { userId } = req.params;
            const user = await User.findById(userId);
            if(!user){
                throw new Error("Incorrect user id")
            }
            user.discordId = null;
            user.discordName = null;
            user.discordNotification = false;
            await user.save();
            res.json({ message: "success" });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getUserInfo(req: Request, res: Response) {
        try {
            const address = req.params.address;
            const wallet = await Wallet.findOne({ address });
            let user = null;
            let wallets: any = []
            if (wallet) {
                user = await User.findOne({ _id: wallet.user }, "_id discordName discordAvatar discordNotification");
                if (user) {
                    const userWallets = await Wallet.find({ user: user.id }, "_id user network address").populate({
                        path: "network",
                        model: Network,
                        select: "_id name iconUrl"
                    });
                    Object.assign(user, { wallets })
                    wallets = userWallets
                }
            }
            let condition = [];
            let lpCondition: any = {}
            if (user && wallets) {
                lpCondition.userId = user.id;
                for (const wallet of wallets) {
                    condition.push({ buyer: wallet.address }, { seller: wallet.address });
                }
            } else {
                condition.push({ buyer: address }, { seller: address });
            }
            const orders = await Order.find({ $or: condition }, "_id amount offer createdAt status").populate("offer", "_id usdtPrice");
            const vol = _.reduce(orders, (acc, order) => {
                if (order.offer && typeof order.offer === 'object' && 'usdtPrice' in order.offer) {
                    return acc + (order.amount * (order.offer as any).usdtPrice);
                }
                return acc;
            }, 0);

            const currentDate = new Date();
            const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
            const twoMonthsAgo = new Date(currentDate.getFullYear(), currentDate.getMonth() - 2, 1);
            const lastMonthOrders = _.filter(orders, order => order.createdAt >= lastMonth && order.createdAt < currentDate);
            const monthBeforeLastOrders = _.filter(orders, order => order.createdAt >= twoMonthsAgo && order.createdAt < lastMonth);
            const lastMonthVol = _.reduce(lastMonthOrders, (acc, order) => {
                if (order.offer && typeof order.offer === 'object' && 'usdtPrice' in order.offer) {
                    return acc + (order.amount * (order.offer as any).usdtPrice);
                }
                return acc;
            }, 0);

            const monthBeforeLastVol = _.reduce(monthBeforeLastOrders, (acc, order) => {
                if (order.offer && typeof order.offer === 'object' && 'usdtPrice' in order.offer) {
                    return acc + (order.amount * (order.offer as any).usdtPrice);
                }
                return acc;
            }, 0);

            const volChange = lastMonthVol - monthBeforeLastVol;
            let volChangePercentage;
            if (monthBeforeLastVol === 0) {
                volChangePercentage = 100;
            } else if (isNaN(volChange / monthBeforeLastVol)) {
                volChangePercentage = 0;
            } else {
                volChangePercentage = (volChange / monthBeforeLastVol) * 100;
            }

            const pendingOrders = _.filter(orders, (order) => order.status === "pending").length;
            const settledOrders = _.filter(orders, (order) => order.status === "settled").length;
            const claimedOrders = _.filter(orders, (order) => order.status === "claimed").length;

            const legendPoints = await LegendPoints.findOne(lpCondition);
            let data = {
                _id: user?.id,
                vol,
                volChangePercentage,
                pendingOrders,
                settledOrders,
                claimedOrders,
                discordName: user ? user.discordName : null,
                discordAvatar: user ? user.discordAvatar : null,
                address,
                wallets,
                totalTrades: orders.length,
                lp: legendPoints ? legendPoints.points : 0
            }
            res.json({ data });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getUserAsset(req: Request, res: Response) {
        try {
            let address = req.params.address;
            const wallet = await Wallet.findOne({ address });
            let user = null;
            let wallets: any = []
            if (wallet) {
                user = await User.findOne({ _id: wallet.user }, "_id discordName discordAvatar discordNotification");
                if (user) {
                    const userWallets = await Wallet.find({ user: user.id }, "_id user network address").populate({
                        path: "network",
                        model: Network,
                        select: "_id name iconUrl"
                    });
                    Object.assign(user, { wallets })
                    wallets = userWallets
                }
            }
            let orderCondition = [];
            let offerCondition = [];
            if (user && wallets) {
                for (const wallet of wallets) {
                    orderCondition.push({ buyer: wallet.address }, { seller: wallet.address });
                    offerCondition.push({ userAddress: wallet.address });
                }
            } else {
                orderCondition.push({ buyer: address }, { seller: address });
                offerCondition.push({ userAddress: address })
            }
            let orders = await Order.find({ $or: orderCondition }, "_id offer");
            let offers = await Offer.find({ $or: offerCondition }, "_id");
            let offersAsOfferId = _.map(offers, (offer) => offer.id.toString())
            let offerIdFromOrders = _.map(orders, (order) => order.offer.toString());
            let combinedIds = offerIdFromOrders.concat(offersAsOfferId)
            let offerIds = _.map(_.uniqWith(combinedIds, _.isEqual), (v) => {return { _id: new mongoose.Types.ObjectId(v) }});
            const tokens = await Offer.aggregate([
                {
                    $match: { $or: offerIds },
                },
                {
                    $sort: { createdAt: -1 }
                },
                {
                    $group: {
                        _id: '$token',
                        offers: { $sum: 1 },
                        amount: { $sum: '$amount' },
                        lastPrice: { $first: '$usdtPrice' },
                        value: { $sum: { $multiply: ['$amount', '$usdtPrice'] } }
                    }
                },
                {
                    $lookup: {
                        from: 'tokens',
                        localField: '_id',
                        foreignField: '_id',
                        as: 'token'
                    },
                },
                {
                    $unwind: '$token'
                },
                {
                    $lookup: {
                        from: 'networks',
                        localField: 'token.network',
                        foreignField: '_id',
                        as: 'network'
                    }
                },
                {
                    $unwind: '$network'
                },
                {
                    $project: {
                        _id: '$token._id',
                        name: '$token.name',
                        logo: '$token.logo',
                        symbol: '$token.symbol',
                        offers: 1,
                        amount: 1,
                        lastPrice: 1,
                        value: 1,
                        networkName: '$network.name',
                        networkIcon: '$network.iconUrl',
                    }
                },
            ]);
            res.json({ data: tokens });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getTradeHistory(req: Request, res: Response) {
        try {
            let { limit } = req.query;
            const address = req.params.address;
            const wallet = await Wallet.findOne({ address });
            let user = null;
            let wallets: any = []
            if (wallet) {
                user = await User.findOne({ _id: wallet.user }, "_id discordName discordAvatar discordNotification");
                if (user) {
                    const userWallets = await Wallet.find({ user: user.id }, "_id user network address").populate({
                        path: "network",
                        model: Network,
                        select: "_id name iconUrl"
                    });
                    Object.assign(user, { wallets })
                    wallets = userWallets
                }
            }
            let condition = [];
            if (user && wallets) {
                for (const wallet of wallets) {
                    condition.push({ buyer: wallet.address }, { seller: wallet.address });
                }
            } else {
                condition.push({ buyer: address }, { seller: address });
            }
            const orders = await Order.find({ $or: condition }, "_id token amount orderType buyer seller offer status onChainId txHash").populate(
                {
                    path: "offer",
                    model: Offer,
                    select: "_id usdtPrice exTokenPrice exToken isFullMatch",
                    populate: {
                        path: "exToken",
                        model: ExToken,
                        select: "_id symbol iconUrl",
                    },
                },
            ).populate({
                path: "token",
                model: Token,
                select: "_id name symbol logo",
                populate: {
                    path: "network",
                    model: Network,
                    select: "_id name iconUrl",
                },
            }).sort({ createdAt: -1 }).limit(limit ? Number(limit) : 0);

            res.json({ data: orders });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
    static async getLeaderboard(req: Request, res: Response) {
        try {
            
            const points = await LegendPoints.find({}, "_id userId points").sort({ points: -1 }).populate({
                path: "userId",
                model: User,
                select: "_id discordName"
            });
            res.json({ data: points });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async questConnection(req: Request, res: Response){
        try {
            const { address, network } = req.body
            let wallet = await Wallet.findOne({ address });
            if (!wallet) {
                const newUser = new User();
                await newUser.save();
                wallet = new Wallet({ user: newUser.id, network, address });
                await wallet.save()
            }
            const user = await User.findById(wallet.user);
            if (!user) {
                throw new Error("Something went wrong")
            }
            res.json({ message: "success" });
        } catch (error: any) {
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}
export default UserController;