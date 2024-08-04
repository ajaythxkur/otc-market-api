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

import "./scheduler/exTokenPrices";
app.get("/", (_req: Request, res: Response) => {
    res.send("Legends Trade");
});

import { appRouter } from "./routes/common.routes";
import { getKeypairFromEnvironment } from "@solana-developers/helpers";
app.use("/app", appRouter)

app.listen(port, () => {
    console.log(`[server]: Server is running at http://localhost:${port}`);
});

const secretkey = getKeypairFromEnvironment("SOLANA_SECRET_KEY");
console.log(secretkey.publicKey.toBase58(), "Address")