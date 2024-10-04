import express from "express";
import { validateData } from "../../middleware/validation.middleware";
import { addExTokenSchema } from "../../schema/premarket.schema";
import P2pExTokenController from "../../controllers/p2p/exToken.controller";
import AdminMiddleware from "../../middleware/admin.middleware";
const exTokenRouter = express.Router();

exTokenRouter.post("/add", AdminMiddleware, validateData(addExTokenSchema), P2pExTokenController.add);
exTokenRouter.put("/update/:id", AdminMiddleware, P2pExTokenController.update);
exTokenRouter.get("/get", P2pExTokenController.getAll);
exTokenRouter.get("/get/:id", P2pExTokenController.get);

//P2p routes
exTokenRouter.get("/get-by-address/:address", P2pExTokenController.getByAddress);
export default exTokenRouter;