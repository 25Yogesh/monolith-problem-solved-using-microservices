// const express = require("express");
// const morgan = require("morgan");

// const app = express();
// app.use(morgan("dev"));

// app.get("/", (req, res) => {
//   for (let i = 0; i < 10000000000; i++) {
//     // Simulating a CPU-intensive task
//   }
//   res.send("Hello, World!");
// });

// app.listen(3002, () => {
//   console.log("Server is running on http://localhost:3002/");
// });

const cluster = require("cluster");
const os = require("os");
const express = require("express");
const morgan = require("morgan");

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);
  console.log(`Forking ${numCPUs} workers...\n`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Optional: log when a worker dies
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    // Optionally respawn the worker
    // cluster.fork();
  });
} else {
  const app = express();
  app.use(morgan("dev"));

  app.get("/", (req, res) => {
    for (let i = 0; i < 10000000000; i++) {
      // Simulating a CPU-intensive task
    }
    res.send(`Hello from worker ${process.pid}`);
  });

  const PORT = 3002;
  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} is running on http://localhost:${PORT}`);
  });
}
