import express, { type Request, type Response } from "express";

const app = express();
const port = 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("hello ts w express");
});

app.listen(port, () => console.log(`server running on port ${port}`));
