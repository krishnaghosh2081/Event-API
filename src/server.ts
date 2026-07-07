import express from "express";
import cors from "cors";
import connectDB from "./dbinit.ts";
import event from "./routes/event.ts"



const app =express();

connectDB();

const port = process.env.PORT || 8080;

// middleware
app.use(express.json());
app.use(cors());

app.use("/api/v1/events", event);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});