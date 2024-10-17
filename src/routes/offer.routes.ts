import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addOfferSchema } from "../schema/premarket.schema";

import OfferController from "../controllers/offer.controllers";
const offerRouter = express.Router();

offerRouter.post("/add", validateData(addOfferSchema), OfferController.add);
offerRouter.put("/cancel/:id", OfferController.cancel);
offerRouter.get("/get", OfferController.getAll);
offerRouter.get("/get/:id", OfferController.get);

// Premarket routes
offerRouter.get("/token-offer", OfferController.getTokenOffer);
offerRouter.get("/user-offer/:address", OfferController.getUserOffer);
offerRouter.get('/galxe-quest', OfferController.galxeCheck)
export default offerRouter;