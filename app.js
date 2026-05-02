import express from "express";
import route from "./routes/index.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));

let PORT = process.env.PORT || 3000;
let URI = process.env.URI;

mongoose
  .connect(URI)
  .then(() => {
    console.log("Mongodb connected");
  })
  .catch((error) => {
    console.log(error, "Ye mongodb error hai");
  });

app.use("/api", (req, res) => {
  return res.send("API is running");
});


app.use("/user", route);
app.use(route);
app.listen(PORT, () => {
  console.log(`server is running ${PORT}`);
});
