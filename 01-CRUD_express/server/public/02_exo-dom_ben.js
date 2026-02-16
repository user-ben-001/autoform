// Niveau 1 ------------------------------------------
// exo 1 
function bienvenue() {
    document.getElementById('titre').textContent = "Bienvenue dans la formation DWWM !";
}
bienvenue()
// exo 2 
function turnRed() {
    const msg = document.getElementById('message');
    msg.style.color = 'red';
    msg.style.fontWeight = 'bold';
}
turnRed()
// exo 3
function turnBlue() {
    const liste = document.querySelectorAll('li')
    for (let li of liste) {
        li.style.color = 'blue';
    }
}
turnBlue()
// Niveau 2 ---------------------------------------
// exo 4 
function txtChange() {
    document.getElementById('exo4').innerHTML = "Le DOM est puissant !"
}
txtChange()
// exo 5 
function addElement() {
    const l5 = document.getElementById('liste')
    const newl = document.createElement("li")
    const newp = document.createTextNode("Fraise")
    newl.appendChild(newp)
    const current = document.getElementById("l5")
    l5.insertBefore(newl, current)
}
addElement()
// exo 6 
function rmvElement() {
    const del = document.getElementById('rmv')
    del.remove()
}
rmvElement()
// Niveau 3 --------------------------------------------------
// exo 7 
btn.addEventListener('click', () => {
    document.getElementById('resultat').innerHTML = "Bouton cliqué !"
})
// exo 8
function colorSwap() {
    let car = document.getElementById('carre')
    let isGreen = 0
    car.addEventListener('click', () => {
        if (isGreen == 1) {
            isGreen = 0;
            car.style.backgroundColor = "gray";
        }
        else {
            isGreen = 1;
            car.style.backgroundColor = "green";
        }
    })
}
colorSwap()
// exo 9 
function earInput() {
    let name = document.getElementById("prenom")
    const btn = document.getElementById("afficherExo9")
    const res = document.getElementById('resultatExo9')
    btn.addEventListener('click', () => {
        res.textContent = "Bonjour " + name.value + " !"
    })
}
earInput()
// Niveau 4 -------------------------------------------------
// exo 10
function arrayGen() {
    const fruits = ["Pomme", "Banane", "Fraise", "Orange"];
    const place = document.getElementById('listeFruits')
    const ul = document.createElement('ul')
    for (let fruit of fruits) {
        const li = document.createElement('li')
        li.textContent = fruit
        ul.appendChild(li)
    }
    place.appendChild(ul)

}
arrayGen()
// exo 11
function compteur() {
    const p = document.getElementById('plus')
    const m = document.getElementById('moins')
    let i = document.getElementById('compteur')
    let x = 0
    p.addEventListener('click', () => {
        x += 1
        i.textContent = x
    })
    m.addEventListener('click', () => {
        x -= 1
        i.textContent = x
    })

}
compteur()
// exo 12
function newList() {
    const addNewElem = document.getElementById('ajouter');
    const input = document.getElementById('item');
    const ul2 = document.getElementById('liste2');
    // Corrige la casse
    addNewElem.addEventListener("click", () => {
        const value = input.value.trim();
        if (!value) return; // ne rien faire si vide

        // créer li
        const li = document.createElement('li');
        li.textContent = value + " "; // espace avant le bouton

        // créer bouton supprimer
        const btnSuppr = document.createElement('button');
        btnSuppr.textContent = "X";
        btnSuppr.style.marginLeft = "10px";
        btnSuppr.addEventListener("click", () => li.remove());

        li.appendChild(btnSuppr);
        ul2.appendChild(li);

        input.value = ""; // vider l'input
    });
}
newList()
// Niveau 5 ---------------------------------------------
// exo 13
function toDo() {
    // definition des repères
    const list = document.getElementById('toDoList')
    const input = document.createElement('input')
    const submit = document.createElement('button')
    // Création du form
    submit.textContent = "Valider"
    submit.setAttribute('id', 'val')
    list.appendChild(input)
    list.appendChild(submit)
    const send = document.getElementById('val')
    // onclick
    send.addEventListener('click', () => {
        // définition des éléments
        const toAdd = input.value.trim()
        const ul = document.createElement('ul')
        const li = document.createElement('li')
        // Texte à ajouter
        li.textContent = toAdd
        // Création des boutons
        // checklist
        const check = document.createElement('button')
        check.textContent = 'done'
        check.style.marginLeft = "10px"
        // delete
        const del = document.createElement('button')
        del.textContent = 'del'
        del.style.marginLeft = '10px'
        // création des éléments
        li.appendChild(check)
        li.appendChild(del)
        ul.appendChild(li)
        list.appendChild(ul)
        // event boutons
        check.addEventListener('click', () => {
            li.style.color = "gray"
            li.style.textDecoration = 'line-through'
        })
        del.addEventListener('click', () => {
            li.remove()
        })

    })
}
toDo()