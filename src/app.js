console.log("APP.JS ARRANCÓ");

import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import passport from "passport";

import initializePassport from "./config/passport.config.js";
import initializeJWT from "./config/jwt.config.js";

import sessionsRouter from "./routes/sessions.router.js";
import usersRouter from "./routes/users.router.js";
import productsRouter from "./routes/products.router.js"

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/products", productsRouter);

initializePassport();
initializeJWT();

app.use(passport.initialize());

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);

mongoose.connect(process.env.MONGO_URL);

app.get("/", (req, res) => {
  res.send("OK");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});