import express, { Express, Request, Response } from "express";
const app = express();

const port = 8000;

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`now listening on port:${port}`);
});
