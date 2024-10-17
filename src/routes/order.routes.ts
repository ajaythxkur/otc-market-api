import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addOrderSchema } from "../schema/premarket.schema";

import OrderController from "../controllers/order.controllers";
const orderRouter = express.Router();

orderRouter.post("/add", validateData(addOrderSchema), OrderController.add);
orderRouter.put("/settle/:id", OrderController.settle);
orderRouter.put("/claim/:id", OrderController.claim);
orderRouter.put("/cancel/:id", OrderController.cancel);
orderRouter.get("/get", OrderController.getAll);
orderRouter.get("/get/:id", OrderController.get);

//Premarket routes
orderRouter.get("/token-order", OrderController.getTokenOrder);
orderRouter.get('/by-offer/:offer', OrderController.getOrderByOffer);
orderRouter.get('/galxe-quest', OrderController.galxeCheck)
orderRouter.get('/galxe-quest-settle', OrderController.galxeSettleCheck);
export default orderRouter;