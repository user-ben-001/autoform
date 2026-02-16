const express = require("express");
const router = express.Router();
const pool = require("../db.js");

module.exports = router;

// routes
router
  .get("/", (req, res) => {
    res.redirect("./pages/index.html");
  })
  .get("/add-user", (req, res) => {
    res.redirect("./pages/add-user.html");
  })
  .get("/modify-user/:id", (req, res) => {
    res.redirect("./pages/");
  });

// routes db userInfo
router
  .get("/db/users", (req, res) => {
    const sql = "SELECT * FROM userInfo";
    pool.query(sql, (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    });
  })
  .get("/db/user/:id", (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM userInfo WHERE id = ?";
    pool.query(sql, id, (err, results) => {
      if (err) throw res.status(500).json(err);
      res.json(results);
    });
  })
  .post("/db/users", (req, res) => {
    const { username, pwd, admin } = req.body;
    const sql = "INSERT INTO userInfo (username, pwd, admin) VALUES (?,?,?)";
    pool.query(sql, [username, pwd, admin], (err, results) => {
      if (err) return res.status(500).json(err);
      console.log(" Envoyés");
      res.redirect("/");
    });
  })
  .put("/db/user/:id", (req, res) => {
    const id = req.params.id;
    const { username, pwd, admin } = req.body;
    const sql =
      "UPDATE userInfo SET username = ?, pwd = ?, admin = ? WHERE id = ?";
    try {
      pool.query(sql, [username, pwd, admin]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  })
  .delete("/db/user/:id", async (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM userInfo WHERE id =?";
    try {
      pool.query(sql, [id]);
      res.json({ message: "User deleted" });
    } catch (err) {
      res.status(500).json({ err: err.message });
    }
  });

// routes db dossiers
router.get("/db/dossiers/user/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM dossiers WHERE user_id = ?";
  pool.query(sql, [id], (err, results) => {
    if (err) throw res.status(500).json(err);
    res.json(results);
  });
});
