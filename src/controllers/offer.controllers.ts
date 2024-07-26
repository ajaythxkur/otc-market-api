import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Offer } from "../models/offer.models";
import { Token } from "../models/token.models";
import { ExToken } from "../models/exToken.models";
class OfferController {
    static async add(req: Request, res: Response){
        try{
            const body = req.body;
            const token = await Token.findById(body.token);
            if(!token){
                throw new Error("Incorrect token id")
            };
            const exToken = await ExToken.findById(body.exToken);
            if(!exToken){
                throw new Error("Incorrect ex token id")
            }
            const remaining = {
                config: token.config,
                network: token.network,

            }
            const offer = new Offer({...body, ...remaining });
            await offer.save();
            res.json({ message: "Offer created successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async cancel(req: Request, res: Response){
        try{
            const id = req.params.id;
            const offer = await Offer.findById(id);
            if(!offer){
                throw new Error("Incorrect offer id")
            }
            offer.status = "cancelled";
            await offer.save();
            res.json({ message: "Offer cancelled successfully" });
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response){
        try{
           const offers = await Offer.find().populate("token").populate("network");
           res.json({ message: "All offers fetched successfully", data: offers })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response){
        try{
            const id = req.params.id;
            const offer = await Offer.findById(id).populate("token").populate("network")
            if(!offer){
                throw new Error("Incorrect offer id")
            };
            res.json({ message: "Offer fetched successfully", data: offer })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default OfferController;