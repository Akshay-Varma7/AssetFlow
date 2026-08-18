import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { errorMW } from "./middlewares/index.js";
import { deptRouter, categoryRouter, personRouter, assetRouter } from "./routes/index.js";
const app = express();
const port = Number(process.env.PORT);
app.use(express.json());
app.use(cookieParser());
app.use("/department", deptRouter);
app.use("/category", categoryRouter);
app.use("/person", personRouter);
app.use("/asset", assetRouter);
app.use(errorMW);
app.listen(port, () => {
    console.log(`listening to port: ${port}`);
});
//# sourceMappingURL=server.js.map