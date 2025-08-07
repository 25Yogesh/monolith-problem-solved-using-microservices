const express = require("express");
const app = express();
const proxy = require("express-http-proxy");

app.use("/", proxy("http://localhost:3002")); //other system forwarded url which have index.service.js file is running
app.use("/stress-test", proxy("http://localhost:3001"));


app.listen(3000, () => {
    console.log("Gateway is running on http://localhost:3000/");
});