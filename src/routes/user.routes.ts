import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { linkWalletSchema } from "../schema/premarket.schema";

import TokenController from "../controllers/token.controllers";
const userRouter = express.Router();

userRouter.post("/link-wallet", validateData(linkWalletSchema), TokenController.add);
userRouter.put("/update/:id", TokenController.update);
userRouter.get("/get", TokenController.getAll);
userRouter.get("/get/:id", TokenController.get);

export default userRouter;