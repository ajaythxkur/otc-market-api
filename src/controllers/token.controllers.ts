import { Request, Response } from "express";
import { Token } from "../models/token.models";
import { StatusCodes } from "http-status-codes";
import { Config } from "../models/config.models";
import { Wallet, web3 } from "@coral-xyz/anchor";
import { SOLANA_SECRET_KEY } from "../utils/env";
import { SolanaPremarket } from "../program/solana-premarket.program";
import { Network } from "../models/network.models";
import { BN } from "bn.js"
import _ from "lodash";
import { getTokenEmbed } from "../discord/embed";
import { sendChannelEmbed, tokenChannelId } from "../discord/send-embed";
import mongoose from "mongoose";
import { Offer } from "../models/offer.models";


interface ICreateSolanaToken {
  name: string,
  logo: string,
  symbol: string,
  website?: string,
  twitter?: string
}
const createSolanaToken = async (endpoint: string, config: string, input: ICreateSolanaToken) => {
  try {
    const connection = new web3.Connection(endpoint);
    const wallet = new Wallet(SOLANA_SECRET_KEY);
    const program = new SolanaPremarket(connection, wallet).program;
    const configPda = new web3.PublicKey(config);
    const configAccount = await program.account.config.fetch(configPda);
    const tokenPda = web3.PublicKey.findProgramAddressSync(
      [Buffer.from("token_config"), configPda.toBuffer(), new BN(Number(configAccount.lastTokenId) + 1).toArrayLike(Buffer, "le", 8)],
      program.programId
    )[0];
    const sig = await program.methods.createTokenConfig(input.name, input.logo, input.symbol, input.website ?? null, input.twitter ?? null).accounts({
      config: configPda,
      tokenConfig: tokenPda,
      authority: wallet.publicKey,
      systemProgram: web3.SystemProgram.programId
    }).rpc();
    await connection.confirmTransaction(sig, "finalized");
    return { done: true, data: { onChainId: tokenPda.toBase58(), txHash: sig } }
  } catch (error: any) {
    return { done: false, error: error.message }
  }
}
interface IUpdateSolanaToken {
  name?: string
  logo?: string
  symbol?: string
  website?: string
  twitter?: string
  settleDuration?: number
  tokenAddress?: string
  status?: string
  startsAt?: number
}

export const TokenStatusConvertor = {
  "active": { active: {} },
  "settle": { settle: {} },
  "cancelled": { cancelled: {} }
}
const updateSolanaToken = async (endpoint: string, token: string, input: IUpdateSolanaToken) => {
  try {
    const connection = new web3.Connection(endpoint);
    const wallet = new Wallet(SOLANA_SECRET_KEY);
    const program = new SolanaPremarket(connection, wallet).program;
    const tokenPda = new web3.PublicKey(token);
    const tokenAccount = await program.account.tokenConfig.fetch(tokenPda);
    const status = input.status ? TokenStatusConvertor[input.status as keyof typeof TokenStatusConvertor] : null
    const sig = await program.methods.updateTokenConfig(
      tokenAccount.id,
      input.settleDuration ? new BN(input.settleDuration) : null,
      input.tokenAddress ? new web3.PublicKey(input.tokenAddress) : null,
      status,
      input.startsAt ? new BN(input.startsAt) : null,
      input.name ?? null,
      input.logo ?? null,
      input.symbol ?? null,
      input.website ?? null,
      input.twitter ?? null
    ).accounts({
      config: tokenAccount.config,
      tokenConfig: tokenPda,
      authority: wallet.publicKey,
    }).rpc();
    await connection.confirmTransaction(sig, "finalized");
    return { done: true, data: _.omitBy(input, _.isNull) }
  } catch (error: any) {
    return { done: false, error: error.message }
  }
}
class TokenController {
  static async add(req: Request, res: Response) {
    try {
      const body = req.body;
      const config = await Config.findById(body.config);
      if (!config) {
        throw new Error("Incorrect config id")
      }
      const network = await Network.findById(config.network);
      if (!network) {
        throw new Error("Incorrect network id in config")
      }
      const confirmation = await createSolanaToken(network.rpcUrl, config.onChainId, body);
      if (!confirmation.done) {
        throw new Error(confirmation.error)
      }
      const token = new Token({ ...body, network: config.network, ...confirmation.data });
      await token.save();
      const embed = getTokenEmbed({
        name: token.name,
        symbol: token.symbol,
        logo: token.logo,
        onChainId: token.onChainId,
        chain: network.name
      });
      await sendChannelEmbed(embed, tokenChannelId);
      res.json({ message: "Token added successfully" })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const body = req.body;
      const token = await Token.findById(id);
      if (!token) {
        throw new Error("Incorrect token id")
      }
      const network = await Network.findById(token.network);
      if (!network) {
        throw new Error("Incorrect network id in token")
      }
      if (body.status && body.status == "ended") {
        await Token.findByIdAndUpdate({ _id: id }, { status: "ended" });
      } else {
        const confirmation = await updateSolanaToken(network.rpcUrl, token.onChainId, body);
        if (!confirmation.done) {
          throw new Error(confirmation.error)
        }
        await Token.findByIdAndUpdate({ _id: id }, confirmation.data);
      }
      res.json({ message: "Token updated successfully" })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const { status, network } = req.query;
      const condition: { [key: string]: any } = {};
      if(status){
        condition.status = status
      }
      if(network){
        condition.network = network;
      }
      const token = await Token.find(condition);
      res.json({ message: "All tokens fetched successfully", data: token })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async get(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const token = await Token.findOne({ _id: id });
      if (!token) {
        throw new Error("Incorrect token id")
      }
      res.json({ message: "Token fetched successfully", data: token })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getTrending(req: Request, res: Response) {
    try {
      const status = req.query.status ?? "active";
      const activeTokensByNumberOfOffers = await Token.aggregate([
        {
          $match: {
            status,
          }
        },
        {
          $lookup: {
            from: 'offers',
            localField: '_id',
            foreignField: 'token',
            as: 'offers'
          }
        },
        {
          $addFields: {
            offers: {
              $filter: {
                input: '$offers',
                as: 'offer',
                cond: {
                  $gte: ['$$offer.createdAt', new Date(Date.now() - 24 * 60 * 60 * 1000)]
                }
              }
            }
          }
        },
        {
          $addFields: {
            vol24h: {
              $sum: {
                $map: {
                  input: '$offers',
                  as: 'offer',
                  in: { $multiply: ['$$offer.usdtPrice', '$$offer.amount'] }
                }
              }
            },
          }
        },
        {
          $addFields: {
            settleEndsAt: {
              $cond: {
                if: { $eq: ['$settleTime', null] },
                then: null,
                else: { $add: ['$settleTime', '$settleDuration'] }
              }
            }
          }
        },
        {
          $addFields: {
            tempSettleEnds: {
              $cond: {
                if: { $eq: ['$startsAt', null] },
                then: null,
                else: { $add: ['$startsAt', '$settleDuration'] }
              }
            }
          }
        },
        {
          $addFields: {
            volumeAll: {
              $sum: {
                $map: {
                  input: '$offers',
                  as: 'offer',
                  in: { $multiply: ['$$offer.usdtPrice', '$$offer.amount'] }
                }
              }
            }
          }
        },
        {
          $unwind: {
            path: '$offers',
            preserveNullAndEmptyArrays: true
          }
        },
        {
          $sort: {
            'offers.createdAt': -1 // Sort offers by createdAt date in descending order
          }
        },
        
        {
          $group: {
            _id: '$_id',
            name: { $first: '$name' },
            logo: { $first: '$logo' },
            symbol: { $first: '$symbol' },
            status: { $first: '$status' },
            vol24h: { $first: '$vol24h' },
            lastPrice: { $first: '$offers.usdtPrice' },
            settleEndsAt: { $first: '$settleEndsAt' },
            volumeAll: { $first: '$volumeAll' },
            offers: { $push: '$offers' },
            secondLastPrice: { $first: { $arrayElemAt: ['$offers.usdtPrice', 1] } },
            tempSettleStarts: { $first: '$startsAt' },
            tempSettleEnds: { $first: '$tempSettleEnds' },
          }
        },
        {
          $addFields: {
            priceChange: {
              $cond: {
                if: { $gte: [{ $size: '$offers' }, 2] },
                then: { $subtract: ['$lastPrice', '$secondLastPrice'] },
                else: 0
              }
            }
          }
        },
        {
          $addFields: {
            vol24hChange: {
              $cond: {
                if: { $gte: [{ $size: '$offers' }, 2] },
                then: {
                  $subtract: [
                    { $multiply: [{ $arrayElemAt: ['$offers.0.usdtPrice', 0] }, { $arrayElemAt: ['$offers.0.amount', 0] }] },
                    { $multiply: [{ $arrayElemAt: ['$offers.1.usdtPrice', 1] }, { $arrayElemAt: ['$offers.1.amount', 1] }] }
                  ]
                },
                else: 0
              }
            }
          }
        },
        {
          $sort: {
            vol24h: -1
          }
        },
        {
          $project: {
            name: 1,
            logo: 1,
            symbol: 1,
            status: 1,
            numberOfOffers: 1,
            vol24h: 1,
            lastPrice: 1,
            settleEndsAt: 1,
            volumeAll: 1,
            priceChange: 1,
            vol24hChange: 1,
            tempSettleStarts: 1,
            tempSettleEnds: 1
          }
        }
      ]);

      res.json({ message: "Token fetched successfully", data: activeTokensByNumberOfOffers })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getTokenInfo(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const token = await Token.findOne({ _id: id });
      if (!token) {
        throw new Error("Incorrect token id")
      }
      const offers = await Offer.find({ token: token.id });
      const recentOffers = _.filter(offers, offer => offer.createdAt >= new Date(Date.now() - 24 * 60 * 60 * 1000));
      const vol24h = _.reduce(recentOffers, (sum, offer) => sum + (offer.usdtPrice * offer.amount), 0);
      const volumeAll = _.reduce(offers, (sum, offer) => sum + (offer.usdtPrice * offer.amount), 0);
      offers.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      const lastPrice = offers.length > 0 ? offers[0].usdtPrice : 0;
      const secondLastPrice = offers.length > 1 ? offers[1].usdtPrice : 0;
      const priceChange = offers.length > 1 ? lastPrice - secondLastPrice : 0;
      const vol24hChange = offers.length > 1
        ? (offers[0].usdtPrice * offers[0].amount) - (offers[1].usdtPrice * offers[1].amount)
        : 0;
      const settleEndsAt = token.settleTime ? new Date(token.settleTime + token.settleDuration) : null;
      const tokenData = {
        name: token.name,
        logo: token.logo,
        symbol: token.symbol,
        status: token.status,
        vol24h,
        lastPrice,
        priceChange,
        vol24hChange,
        volumeAll,
        settleEndsAt,
        tempSettleStarts: token.startsAt,
      }

      res.json({ message: "Token fetched successfully", data: tokenData })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getTokens(req: Request, res: Response) {
    try {
      const condition = { status: "active" };
      let limit = 20;
      if (req.query.limit) {
        limit = Number(req.query.limit)
      }
      if (req.query.status) {
        condition.status = req.query.status.toString()
      }
      const tokens = await Token.aggregate([
        { $match: condition },
        { $sample: { size: limit } },
        {
          $lookup: {
            from: "networks",
            localField: "network",
            foreignField: "_id",
            as: "network",
          }
        },
        { $unwind: '$network' },
        {
          $lookup: {
            from: 'offers',
            localField: '_id',
            foreignField: 'token',
            as: 'offers'
          }
        },
        {
          $addFields: {
            volAll: {
              $sum: {
                $map: {
                  input: '$offers',
                  as: 'offer',
                  in: { $multiply: ['$$offer.usdtPrice', '$$offer.amount'] }
                }
              }
            },
            last24hOffers: {
              $filter: {
                input: '$offers',
                as: 'offer',
                cond: {
                  $gte: ['$$offer.createdAt', new Date(Date.now() - 24 * 60 * 60 * 1000)]
                }
              }
            },
            recentOffers: {
              $sortArray: {
                input: '$offers',
                sortBy: { createdAt: -1 }
              }
            },
            vol24h: {
              $sum: {
                $map: {
                  input: '$last24hOffers',
                  as: 'offer',
                  in: { $multiply: ['$$offer.usdtPrice', '$$offer.amount'] }
                }
              }
            }
          }
        },
        {
          $addFields: {
            endingAt: {
              $cond: {
                if: { $eq: ['$settleTime', null] },
                then: null,
                else: { $add: ['$settleTime', '$settleDuration'] }
              }
            }
          }
        },
        {
          $addFields: {
            settleEnds: {
              $cond: {
                if: { $eq: ['$startsAt', null] },
                then: null,
                else: { $add: ['$startsAt', '$settleDuration'] }
              }
            }
          }
        },
        {
          $group: {
            _id: '$_id',
            name: { $first: '$name'},
            logo: { $first: '$logo'},
            symbol: { $first: '$symbol'},
            status: { $first: '$status'},
            network: { $first: '$network'},
            volAll: { $first: '$volAll'},
            vol24h: { $first: '$vol24h'},
            lastPrice: { $first: { $arrayElemAt: ['$recentOffers.usdtPrice', 0] } },
            startingAt: { $first: '$startsAt' },
            endingAt: { $first: '$endingAt' },
            settleEnds: { $first: '$settleEnds' }
          }
        },
        {
          $project: {
            name: 1,
            logo: 1,
            symbol: 1,
            status: 1,
            'network._id': 1,
            'network.name': 1,
            'network.rpcUrl': 1,
            'network.explorerUrl': 1,
            'network.iconUrl': 1,
            volAll: 1,
            vol24h: 1,
            lastPrice: 1, 
            startingAt: 1,
            endingAt: 1,
            settleEnds: 1
          }
        }
      ]);
      res.json({ message: "Token fetched successfully", data: tokens })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }
}


export default TokenController

