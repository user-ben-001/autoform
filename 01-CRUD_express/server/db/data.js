let persons = [
  { id: 0, name: "Ben" },
  { id: 1, name: "Jerry" },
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

// export function
module.exports = { getPerson, insertPerson, updatePerson, removePerson };
