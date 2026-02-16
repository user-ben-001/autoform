const express = require("express");
const router = express.Router();

module.exports = router;

// Simulation BDD
let persons = [
  { id: 0, name: "John" },
  { id: 1, name: "Jane" },
];

// Fonctions d'appels
function getPerson(id) {
  return persons.find((p) => p.id === +id);
}

function insertPerson(p) {
  p.id = persons.length;
  persons.push(p);
  return p;
}

function removePerson(id) {
  persons = persons.filter((p) => p.id !== +id);
}

function updatePerson(person) {
  persons = persons.map((p) => (p.id === +person.id ? person : p));
}

// Routes
router.get("/", (req, res) => {
  res.json("Hello world!!");
});

router.get("/persons", (req, res) => {
  res.json(persons);
});

router
  .post("/person", (req, res) => {
    const p = insertPerson(req.body);
    res
      .status(201)
      .set("Location", "/persons/" + p.id)
      .json(p);
  })

  .get("/persons/:id", (req, res) => {
    res.json(getPerson(req.params.id));
  })

  .patch("/person/:id", (req, res) => {
    updatePerson(req.body);
    res.status(200).json(req.body);
  })

  .delete("/person/:id", (req, res) => {
    removePerson(req.params.id);
    res.status(204).end();
  });

// Redirection route inconnues
router.use((req, res) => {
  res.status(404);
  res.json({
    error: "Page not found",
  });
});
