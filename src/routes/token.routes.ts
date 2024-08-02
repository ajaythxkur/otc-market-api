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

tokenRouter.get("/trending", TokenController.getTrending);
tokenRouter.get("/info/:id", TokenController.getTokenInfo)

tokenRouter.get("/premarket", TokenController.getTokens);
export default tokenRouter;