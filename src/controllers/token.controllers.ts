import { Request, Response } from "express";
import { Token } from "../models/token.models";
import { StatusCodes } from "http-status-codes";
import { Config } from "../models/config.models";
import { Wallet, web3 } from "@coral-xyz/anchor";
import { SOLANA_SECRET_KEY } from "../utils/env";
import { Network } from "../models/network.models";
import { BN } from "bn.js"
import _ from "lodash";
import { getTokenEmbed } from "../discord/embed";
import { sendChannelEmbed, tokenChannelId } from "../discord/send-embed";
import mongoose from "mongoose";
import { AptosPremarket } from "../lib/aptos";
import { AnchorPremarket } from "../lib/program";

// const getSolDataFromPda = async (endpoint: string, token: string,) => {
//   try {
//     const connection = new web3.Connection(endpoint);
//     const keypair = web3.Keypair.fromSecretKey(new TextEncoder().encode(SOLANA_SECRET_KEY))
//     const wallet = new Wallet(keypair);
//     const program = new SolanaPremarket(connection, wallet).program;
//     const tokenPda = new web3.PublicKey(token);
//     const tokenAccount = await program.account.tokenConfig.fetch(tokenPda);
//     return Number(tokenAccount.settleTime);
//   } catch (error) {
//     return null
//   }
// }
class TokenController {
  // static async getViaOnChainId(req: Request, res: Response) {
  //   try {
  //     const id = req.params.id;
  //     const token = await Token.findById(id);
  //     if (!token) {
  //       throw new Error("Incorrect token id")
  //     };
  //     const network = await Network.findById(token.network);
  //     if (!network) {
  //       throw new Error("Incorrect network id in token")
  //     }
  //     let data = null
  //     if (network.name === "Solana") {
  //       data = await getSolDataFromPda(network.rpcUrl, token.onChainId)
  //     }
  //     res.json({ data })
  //   } catch (error: any) {
  //     res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
  //   }
  // }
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
      let confirmation;
      if (network.name === "Solana") {
        const anchor = new AnchorPremarket(network.rpcUrl);
        confirmation = await anchor.createToken(body.name, body.logo, body.symbol, body.website, body.twitter);
      }
      if (network.name === "Aptos" || network.name === "Movement") {
        const aptos = new AptosPremarket(network);
        confirmation = await aptos.createToken(body.name, body.logo, body.symbol, body.website, body.twitter)
      }
      if (!confirmation) {
        throw new Error("Nothing to add")
      }
      if (!confirmation.done) {
        throw new Error(confirmation.error)
      }
      const token = new Token({ ...body, network: config.network, ...confirmation.data });
      await token.save();
      // const embed = getTokenEmbed({
      //   name: token.name,
      //   symbol: token.symbol,
      //   logo: token.logo,
      //   onChainId: token.onChainId,
      //   chain: network.name
      // });
      // await sendChannelEmbed(embed, tokenChannelId);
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
        let confirmation;
        if (network.name === "Solana") {
          const anchor = new AnchorPremarket(network.rpcUrl);
          confirmation = await anchor.updateToken(token.onChainId, body.name, body.logo, body.symbol, body.website, body.twitter, body.settleDuration, body.tokenAddress, body.status);
        }
        if (network.name === "Aptos" || network.name == "Movement") {
          const aptos = new AptosPremarket(network);
          let status;
          if (body.status === "settle") {
            status = "1"
          }
          if (body.status === "ended") {
            status = "2";
          }
          confirmation = await aptos.updateToken(token.onChainId, body.name, body.logo, body.symbol, body.website, body.twitter, body.settleDuration, body.tokenAddress, status);
        }
        if (!confirmation) {
          throw new Error("Nothing to update")
        }
        if (!confirmation.done) {
          throw new Error(confirmation.error)
        }
        await Token.findByIdAndUpdate({ _id: id }, { startsAt: body.startsAt, ...confirmation.data });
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
      if (status) {
        condition.status = status
      }
      if (network) {
        condition.network = network;
      }
      const token = await Token.find(condition).populate({
        path: "config",
        model: Config,
        select: "_id onChainId"
      });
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

  static async getNewListing(_req: Request, res: Response) {
    try {
      const tokens = await Token.find({}, "_id name logo symbol status").limit(6).sort({ createdAt: -1 }).populate("network", "_id name iconUrl");
      res.json({ data: tokens })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getTrendingToken(req: Request, res: Response) {
    try {
      const { limit } = req.query;
      const tokens = await Token.aggregate([
        {
          $match: {
            status: { $ne: "ended" }
          }
        },
        {
          $limit: limit ? Number(limit) : 6,
        },
        {
          $lookup: {
            from: "offers",
            localField: "_id",
            foreignField: "token",
            as: "offers"
          }
        },
        {
          $lookup: {
            from: "networks",
            localField: "network",
            foreignField: "_id",
            as: "network"
          }
        },
        {
          $unwind: "$network"
        },
        {
          $addFields: {
            lastPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -1] },
                    0
                  ]
                },
                0
              ]
            },
            volAll: {
              $ifNull: [
                {
                  $sum: {
                    $map: {
                      input: "$offers",
                      as: "offer",
                      in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                    }
                  }
                },
                0
              ]
            },
          }
        },
        {
          $sort: {
            volAll: -1
          }
        },
        {
          $project: {
            _id: 1,
            name: 1,
            logo: 1,
            symbol: 1,
            lastPrice: 1,
            volAll: 1,
            network: { _id: '$network._id', name: '$network.name', iconUrl: '$network.iconUrl' },
            status: 1,
          }
        }
      ])
      res.json({ data: tokens })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getHotToken(req: Request, res: Response) {
    try {
      const { limit } = req.query;
      const tokens = await Token.aggregate([
        // {
        //   $match: {
        //     status: "active"
        //   }
        // },
        {
          $limit: limit ? Number(limit) : 6,
        },
        {
          $lookup: {
            from: "offers",
            localField: "_id",
            foreignField: "token",
            as: "offers"
          }
        },
        {
          $lookup: {
            from: "networks",
            localField: "network",
            foreignField: "_id",
            as: "network"
          }
        },
        {
          $unwind: "$network"
        },
        {
          $addFields: {
            lastPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -1] },
                    0
                  ]
                },
                0
              ]
            },
            volAll: {
              $ifNull: [
                {
                  $sum: {
                    $map: {
                      input: "$offers",
                      as: "offer",
                      in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                    }
                  }
                },
                0
              ]
            },
            vol24h: {
              $ifNull: [
                {
                  $let: {
                    vars: {
                      last24hOffers: {
                        $filter: {
                          input: "$offers",
                          as: "offer",
                          cond: {
                            $gt: ["$$offer.createdAt", new Date(Date.now() - 24 * 60 * 60 * 1000)]
                          }
                        }
                      }
                    },
                    in: { $sum: "$$last24hOffers.usdtPrice" }
                  }
                },
                0
              ]
            },
            vol24hChange: {
              $cond: {
                if: { $eq: ["$vol24h", 0] },
                then: 100,
                else: {
                  $cond: {
                    if: { $eq: ["$volAll", 0] },
                    then: 0,
                    else: {
                      $multiply: [
                        {
                          $divide: [
                            { $subtract: ["$volAll", "$vol24h"] },
                            "$vol24h"
                          ]
                        },
                        100
                      ]
                    }
                  }
                }
              }
            }
          }
        },
        {
          $sort: {
            volAll: -1
          }
        },
        {
          $project: {
            _id: 1,
            name: 1,
            logo: 1,
            symbol: 1,
            lastPrice: 1,
            vol24hChange: {
              $ifNull: ["$vol24hChange", 0]
            },
            network: {
              _id: "$network._id",
              name: "$network.name",
              iconUrl: "$network.iconUrl",
              explorerUrl: "$network.explorerUrl",
            },
          }
        }
      ]);
      res.json({ data: tokens })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getDetailedToken(req: Request, res: Response) {
    try {
      const status = req.query.status;
      let condition: any = {};
      if (status === "ended" || status === "cancelled") {
        condition.status = status
      } else {
        condition = {
          $or: [{ status: "active", }, { status: "settle" }]
        }
      }
      console.log(condition);
      const tokens = await Token.aggregate([
        {
          $match: condition
        },
        {
          $lookup: {
            from: "offers",
            localField: "_id",
            foreignField: "token",
            as: "offers"
          }
        },
        {
          $sort: {
            createdAt: -1
          }
        },
        {
          $addFields: {
            lastPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -1] },
                    0
                  ]
                },
                0
              ]
            },
            previousPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -2] },
                    0
                  ]
                },
                0
              ]
            },
            volAll: {
              $ifNull: [
                {
                  $sum: {
                    $map: {
                      input: "$offers",
                      as: "offer",
                      in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                    }
                  }
                },
                0
              ]
            },
            vol24h: {
              $let: {
                vars: {
                  last24hOffers: {
                    $filter: {
                      input: "$offers",
                      as: "offer",
                      cond: {
                        $gt: ["$$offer.createdAt", new Date(Date.now() - 24 * 60 * 60 * 1000)]
                      }
                    }
                  }
                },
                in: {
                  $ifNull: [{
                    $sum: {
                      $map: {
                        input: "$$last24hOffers", // Use last24hOffers here
                        as: "offer",
                        in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                      }
                    }
                  }, 0]
                }
              }
            }            
          }
        },
        {
          $addFields: {
            lastPriceChange: {
              $cond: {
                if: { $eq: ["$previousPrice", 0] },
                then: 0,
                else: {
                  $multiply: [
                    {
                      $divide: [
                        // { $subtract: ["$lastPrice", "$previousPrice"] },
                        // "$previousPrice"
                        { $subtract: [{ $toDouble: "$lastPrice" }, { $toDouble: "$previousPrice" }] },
                        { $toDouble: "$previousPrice" }
                      ]
                    },
                    100
                  ]
                }
              }
            },
            vol24hChange: {
              $cond: {
                if: { $eq: ["$vol24h", 0] },
                then: 0,
                else: {
                  $multiply: [
                    {
                      $divide: [
                        // { $subtract: ["$volAll", "$vol24h"] },
                        // "$vol24h"
                        { $subtract: [{ $toDouble: "$volAll" }, { $toDouble: "$vol24h" }] },
                        { $toDouble: "$vol24h" }
                      ]
                    },
                    100
                  ]

                }
              }
            }
          }
        },
        {
          $lookup: {
            from: "networks",
            localField: "network",
            foreignField: "_id",
            as: "network"
          }
        },
        {
          $unwind: "$network"
        },
        {
          $project: {
            _id: 1,
            name: 1,
            logo: 1,
            symbol: 1,
            lastPrice: 1,
            lastPriceChange: 1,
            volAll: 1,
            vol24h: 1,
            vol24hChange: 1,
            settleTime: 1,
            website: 1,
            twitter: 1,
            settleStartsAt: "$startsAt",
            settleEndsAt: {
              $ifNull: [
                { $add: ["$startsAt", "$settleDuration"] },
                null
              ]
            },

            status: 1,
            settleDuration: 1,
            network: {
              _id: "$network._id",
              name: "$network.name",
              iconUrl: "$network.iconUrl",
              explorerUrl: "$network.explorerUrl",
            },
            tokenAddress: 1,
          }
        }
      ]);

      res.json({ data: tokens })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

  static async getDetailedTokenById(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const tokens = await Token.aggregate([
        {
          $match: {
            _id: new mongoose.Types.ObjectId(id),
          }
        },
        {
          $lookup: {
            from: "offers",
            localField: "_id",
            foreignField: "token",
            as: "offers"
          }
        },
        {
          $sort: {
            createdAt: -1
          }
        },
        {
          $addFields: {
            lastPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -1] },
                    0
                  ]
                },
                0
              ]
            },
            previousPrice: {
              $ifNull: [
                {
                  $arrayElemAt: [
                    { $slice: ["$offers.usdtPrice", -2] },
                    0
                  ]
                },
                0
              ]
            },
            volAll: {
              $ifNull: [
                {
                  $sum: {
                    $map: {
                      input: "$offers",
                      as: "offer",
                      in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                    }
                  }
                },
                0
              ]
            },
            vol24h: {
              $let: {
                vars: {
                  last24hOffers: {
                    $filter: {
                      input: "$offers",
                      as: "offer",
                      cond: {
                        $gt: ["$$offer.createdAt", new Date(Date.now() - 24 * 60 * 60 * 1000)]
                      }
                    }
                  }
                },
                in: {
                  $ifNull: [{
                    $sum: {
                      $map: {
                        input: "$$last24hOffers", // Use last24hOffers here
                        as: "offer",
                        in: { $multiply: ["$$offer.usdtPrice", "$$offer.amount"] }
                      }
                    }
                  }, 0]
                }
              }
            }            
          }
        },
        {
          $addFields: {
            lastPriceChange: {
              $cond: {
                if: { $eq: ["$previousPrice", 0] },
                then: 0,
                else: {
                  $multiply: [
                    {
                      $divide: [
                        // { $subtract: ["$lastPrice", "$previousPrice"] },
                        // "$previousPrice"
                        { $subtract: [{ $toDouble: "$lastPrice" }, { $toDouble: "$previousPrice" }] },
                        { $toDouble: "$previousPrice" }
                      ]
                    },
                    100
                  ]
                }
              }
            },
            vol24hChange: {
              $cond: {
                if: { $eq: ["$vol24h", 0] },
                then: 0,
                else: {
                  $multiply: [
                    {
                      $divide: [
                        // { $subtract: ["$volAll", "$vol24h"] },
                        // "$vol24h"
                        { $subtract: [{ $toDouble: "$volAll" }, { $toDouble: "$vol24h" }] },
                        { $toDouble: "$vol24h" }
                      ]
                    },
                    100
                  ]

                }
              }
            }
          }
        },
        {
          $lookup: {
            from: "networks",
            localField: "network",
            foreignField: "_id",
            as: "network"
          }
        },
        {
          $unwind: "$network"
        },
        {
          $project: {
            _id: 1,
            name: 1,
            logo: 1,
            symbol: 1,
            lastPrice: 1,
            lastPriceChange: 1,
            volAll: 1,
            vol24h: 1,
            vol24hChange: 1,
            settleTime: 1,
            website: 1,
            twitter: 1,
            settleStartsAt: "$startsAt",
            settleEndsAt: {
              $ifNull: [
                { $add: ["$startsAt", "$settleDuration"] },
                null
              ]
            },

            status: 1,
            settleDuration: 1,
            network: {
              _id: "$network._id",
              name: "$network.name",
              iconUrl: "$network.iconUrl",
              explorerUrl: "$network.explorerUrl",
            },
            tokenAddress: 1,
          }
        }
      ]);
      res.json({ data: tokens[0] ?? null })
    } catch (error: any) {
      res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
    }
  }

}


export default TokenController

