import express from "express";
import { validateData } from "../middleware/validation.middleware";
import { linkWalletSchema } from "../schema/premarket.schema";

import UserController from "../controllers/user.controller";
const userRouter = express.Router();

// Common routes
userRouter.post("/link-wallet", validateData(linkWalletSchema), UserController.linkWallet);
userRouter.get(`/get-user`, UserController.getUser);
userRouter.post('/discord-connect/:address', UserController.discordConnect);
userRouter.get('/user-detail/:address', UserController.getUserInfo);
userRouter.get('/asset/:address', UserController.getUserAsset);
userRouter.get('/trade-history/:address', UserController.getTradeHistory);
userRouter.put("/discord-notification-setting", UserController.changeDiscordNotficationSetting);
userRouter.get("/leaderboard", UserController.getLeaderboard);
userRouter.post('/quest-connect', UserController.questConnection);
userRouter.delete('/disconnect-discord/:userId', UserController.disconnectDiscord);
export default userRouter;  