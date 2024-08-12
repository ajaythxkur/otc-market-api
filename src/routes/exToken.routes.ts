import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addExTokenSchema } from "../schema/premarket.schema";

import ExTokenController from "../controllers/exToken.controllers";
import AdminMiddleware from "../middleware/admin.middleware";
const exTokenRouter = express.Router();

exTokenRouter.post("/add", AdminMiddleware, validateData(addExTokenSchema), ExTokenController.add);
exTokenRouter.put("/update/:id", AdminMiddleware, ExTokenController.update);
exTokenRouter.get("/get", ExTokenController.getAll);
exTokenRouter.get("/get/:id", ExTokenController.get);

//Premarket routes
exTokenRouter.get("/get-by-address/:address", ExTokenController.getByAddress);
export default exTokenRouter;