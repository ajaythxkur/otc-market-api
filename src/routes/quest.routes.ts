import express from "express";
import QuestController from "../controllers/quest.controllers";
const questRouter = express.Router();

// Common routes
questRouter.post("/claim/:address", QuestController.claim8hrPoints);
questRouter.get("/get-lp/:address", QuestController.getLp)
export default questRouter;  