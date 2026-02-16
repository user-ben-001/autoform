const express = require("express");
const routerV100 = require("./router100.js");
const routerV101 = require("./router101.js");
const path = require("path");

const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const app = express();
// const errorHandler = require("./errorHandler.js");   <- should use import method but crashes the server due to the use of require()

const port = process.env.PORT || 8000;

// app.use(errorHandler());
app.use(express.static(path.join(__dirname, "/public")));
app.use(morgan("combined"));
app.use(cors());
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
);
// app.use("/", routerV101); // correctif 1
app.use("/", (req, res) => {
  res.redirect("./02_exo_dom_model.html");
}); // correctif 1
app.listen(port, () => console.log("Server app http://localhost:" + port));
