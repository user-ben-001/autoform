require("dotenv").config();
const express = require("express");
const path = require("path");
const routerV100 = require("./routes/router100");

const app = express();
const port = process.env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "/public")));

app.use("/", routerV100);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});