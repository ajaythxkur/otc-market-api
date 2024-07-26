import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Offer } from "../models/offer.models";
import { Order } from "../models/order.models";
import { populate } from "dotenv";
class OrderController {
    static async add(req: Request, res: Response){
        try{
            const body = req.body;
            const offer = await Offer.findById(body.offer);
            if(!offer){
                throw new Error("Incorrect offer id")
            };
            const order = new Order(body);
            await order.save();
            res.json({ message: "Order created successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async settle(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "settled";
            await order.save();
            res.json({ message: "Order settled successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async claim(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "claimed";
            await order.save();
            res.json({ message: "Order claimed successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async cancel(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id);
            if(!order){
                throw new Error("Incorrect order id")
            };
            order.status = "cancelled";
            await order.save();
            res.json({ message: "Order cancelled successfully" })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async getAll(req: Request, res: Response){
        try{
           const orders = await Order.find().populate({ 
             path: "offer",
            //  populate: {
            //     path: "token",
            //     populate: {
            //         path: "network"
            //     }
            //  },
           });
           res.json({ message: "All offers fetched successfully", data: orders })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }

    static async get(req: Request, res: Response){
        try{
            const id = req.params.id;
            const order = await Order.findById(id).populate("offer");
            if(!order){
                throw new Error("Incorrect order id")
            };
            res.json({ message: "Order fetched successfully", data: order })
        }catch(error: any){
            res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ error: "Internal server error", details: error.message })
        }
    }
}

export default OrderController;