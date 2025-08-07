//this file and package.json are used on another device to test the load balancing

const express = require("express");
const morgan = require("morgan");

const app = express();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  for (let i = 0; i < 10000000000; i++) {
    // Simulating a CPU-intensive task
  }
  res.send("Hello, World!");
});

app.listen(3001, () => {
  console.log("Server is running on http://localhost:3001/");
});
