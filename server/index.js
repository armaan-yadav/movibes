import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import http from "http";
import mongoose from "mongoose";
import "dotenv/config";
import routes from "./src/routes/index.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/api/v1", routes);

const port = process.env.PORT || 5000;

const server = http.createServer(app);

async function main() {
  try {
    console.log('Connecting to mongo db:',process.env.MONGODB_URL)
    await mongoose.connect(process.env.MONGODB_URL)

    console.log("MongoDB Connected");
    server.listen(port, () => {
      console.log(`Server is listening to port ${port}`);
    })

} catch (error) {
      console.log(error );
      process.exit(1);
  }
}

main();
