// Get dom elements
const display = document.getElementById("display");

const userNameDiplay = document.getElementById("username-display");
const newUser = document.getElementById("user-add");

// functions
async function getUsers() {
  const response = await fetch("/db/users");
  const data = await response.json();
  const ul = document.createElement("ul");
  const btnMod = document.createElement("button");
  const btnDel = document.createElement("button");
  data.forEach((user) => {
    ul.innerHTML += `
    <li>
    <p>user ${user.id} : ${user.username}</p>
    </li>
    <button onClick="getUser(${user.id})" >Modifier</button>
    <button onClick="delUser(${user.id})" >Supprimer</button>
    `;
  });
  display.innerHTML = "";
  display.appendChild(ul);
}

async function delUser(id) {
  if (window.confirm("Delete ?")) {
    await fetch(`/db/user/${id}`, { method: "DELETE" });
    getUsers();
  }
}

// eventHandlers

// onlaunch
getUsers();
