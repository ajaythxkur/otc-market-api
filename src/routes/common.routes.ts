import express from "express";
const app = express();

import networkRouter from "./network.routes";
app.use("/network", networkRouter);

import configRouter from "./config.routes";
app.use("/config", configRouter);

import tokenRouter from "./token.routes";
app.use("/token", tokenRouter);

import exTokenRouter from "./exToken.routes";
app.use("/ex-token", exTokenRouter);

import offerRouter from "./offer.routes";
app.use("/offer", offerRouter);

import orderRouter from "./order.routes";
app.use("/order", orderRouter);

import userRouter from "./user.routes";
app.use("/user", userRouter);

import questRouter from "./quest.routes"
app.use("/quest", questRouter);

export const appRouter = app;