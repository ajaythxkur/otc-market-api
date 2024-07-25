import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addTokenSchema } from "../schema/premarket.schema";

import TokenController from "../controllers/token.controllers";
const tokenRouter = express.Router();

tokenRouter.post("/add", validateData(addTokenSchema), TokenController.add);
tokenRouter.put("/update/:id", TokenController.update);
tokenRouter.get("/get", TokenController.getAll);
tokenRouter.get("/get/:id", TokenController.get);

export default tokenRouter;