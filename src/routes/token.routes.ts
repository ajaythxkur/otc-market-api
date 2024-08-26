import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addTokenSchema } from "../schema/premarket.schema";

import TokenController from "../controllers/token.controllers";
import AdminMiddleware from "../middleware/admin.middleware";
const tokenRouter = express.Router();

tokenRouter.post("/add", AdminMiddleware, validateData(addTokenSchema), TokenController.add);
tokenRouter.put("/update/:id", AdminMiddleware, TokenController.update);
tokenRouter.get("/get", TokenController.getAll);
tokenRouter.get("/get/:id", TokenController.get);
// tokenRouter.get("/decode/:id", TokenController.getViaOnChainId)
// premarket routes
tokenRouter.get("/new-listing", TokenController.getNewListing);
tokenRouter.get("/trending", TokenController.getTrendingToken);
tokenRouter.get("/hot", TokenController.getHotToken);
tokenRouter.get("/detailed", TokenController.getDetailedToken);
tokenRouter.get("/detailed/:id", TokenController.getDetailedTokenById);

export default tokenRouter;