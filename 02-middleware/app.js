import express from "express";
import { authenticate } from "./authMiddleware.js";

const app = express();
const PORT = 3000;

app.get("/dashboard", authenticate, (req, res) => {
  res.send("Bienvenue sur le tableau de bord");
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
