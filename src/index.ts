import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import helmet from "helmet";
import connectDB from "./database/mongoose";

const app: Express = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
connectDB();
const port = process.env.PORT || 8080;

app.get("/", (_req: Request, res: Response) => {
    res.send("Legends Trade");
});

import { appRouter } from "./routes/common.routes";
import { SOLANA_SECRET_KEY } from "./utils/env";
app.use("/app", appRouter)

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});
console.log(SOLANA_SECRET_KEY.publicKey.toBase58())