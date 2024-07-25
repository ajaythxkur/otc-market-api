import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { addAndUpdateNetworkSchema } from "../schema/premarket.schema";

import NetworkController from "../controllers/network.controllers";
const networkRouter = express.Router();

networkRouter.post("/add", validateData(addAndUpdateNetworkSchema), NetworkController.addNetwork);
networkRouter.put("/update/:id", validateData(addAndUpdateNetworkSchema), NetworkController.updateNetwork);
networkRouter.get("/get", NetworkController.getAll);
networkRouter.get("/get/:id", NetworkController.get);

export default networkRouter;