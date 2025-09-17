const URL = "http://localhost:3000/dioses";
const godsList = document.getElementById("godsList");
const btnShowAll = document.getElementById("btnShowAll");
const btnShowNameDomain = document.getElementById("btnShowNameDomain");
const btnShowAttr = document.getElementById("btnShowAttr");
const attrInput = document.getElementById("attrInput");
const inputNameAdd = document.getElementById("nameAdd");
const inputDomainAdd = document.getElementById("domainAdd");
const inputSimbolAdd = document.getElementById("simbolAdd");
const inputPowerAdd = document.getElementById("powerLevelAdd");
const inputCityAdd = document.getElementById("cityAdd");
const inputIdEdit = document.getElementById("idEdit");
const inputNameEdit = document.getElementById("nameEdit");
const inputDomainEdit = document.getElementById("domainEdit");
const inputSimbolEdit = document.getElementById("simbolEdit");
const inputPowerEdit = document.getElementById("powerLevelEdit");
const inputCityEdit = document.getElementById("cityEdit");
const formEditGod = document.getElementById("editGodForm");
const formAddGod = document.getElementById("addGodForm");

async function getAllGods() {

    try{
        let response = await fetch(URL);
        let gods = await response.json();
        let categoria;

        godsList.innerHTML = "";
    
        gods.forEach(god => {
            if (god.poder >= 9000) {
                categoria = "legendario";
            } else if (god.poder >= 95) {
                categoria = "supremo";
            } else if (god.poder >= 85) {
                categoria = "poderoso";
            } else if (god.poder >= 50) {
                categoria = "normal";
            } else {
                categoria = "débil";
            }

            const li = document.createElement("li");
            li.className = `list-item ${categoria}`;
            li.innerHTML = `
              <div class="contenido">
                <strong>${god.nombre}</strong> — Dominio: ${god.dominio} — Simbolo: ${god.simbolo} — Nivel de poder: ${god.poder} — Ciudad: ${god.ciudad} — Categoria: ${categoria} — id: ${god.id}
              </div>
              <div class="acciones">
                <button class="btn-edit editar" data-id="${god.id}">Editar</button>
                <button class="btn-danger eliminar" data-id="${god.id}">Eliminar</button>
              </div>
            `;
            godsList.appendChild(li);
        });
    
        // No listeners aquí para evitar duplicados
    }catch (error){
        console.error("Error al cargar los usuarios: ", error)
    }
}

async function deleteGod(id) {
    try{
        const resp = await fetch(`${URL}/${id}`, { method: "DELETE" });
        if(!resp.ok){
            throw new Error("HTTP" + resp.status);
        }
        await getAllGods();
    }catch(error){
        console.error(error);
    }
}

async function addGod(e) {
    e.preventDefault();


}

// Toolbar events
btnShowAll?.addEventListener("click", () => getAllGods());
btnShowNameDomain?.addEventListener("click", async () => {
    try {
        const res = await fetch(URL);
        const gods = await res.json();
        godsList.innerHTML = "";
        gods.forEach(god => {
            const li = document.createElement("li");
            li.className = "list-item";
            li.innerHTML = `
              <div class="contenido">
                <strong>${god.nombre}</strong> — Dominio: ${god.dominio}
              </div>
              <div class="acciones">
                <button class="btn-edit editar" data-id="${god.id}">Editar</button>
                <button class="btn-danger eliminar" data-id="${god.id}">Eliminar</button>
              </div>
            `;
            godsList.appendChild(li);
        });
    } catch(err) { console.error(err); }
});

btnShowAttr?.addEventListener("click", async () => {
    const attr = attrInput?.value?.trim();
    if (!attr) { alert("Ingresá un atributo válido"); return; }
    try {
        const res = await fetch(URL);
        const gods = await res.json();
        if (!(attr in gods[0])) { alert("Atributo inexistente"); return; }
        godsList.innerHTML = "";
        gods.forEach(god => {
            const li = document.createElement("li");
            li.className = "list-item";
            li.innerHTML = `
              <div class="contenido">
                ${attr}: <strong>${god[attr]}</strong>
              </div>
            `;
            godsList.appendChild(li);
        });
    } catch(err) { console.error(err); }
});

// Inicial: mostrar todos
// Delegación de eventos centralizada para acciones en la lista
godsList.addEventListener("click", async (e) => {
    const delBtn = e.target.closest(".btn-danger.eliminar");
    if (delBtn) {
        const id = delBtn.dataset.id;
        await deleteGod(id);
        return;
    }
    const editBtn = e.target.closest(".btn-edit.editar");
    if (editBtn) {
        const id = editBtn.dataset.id;
        try {
            const res = await fetch(`${URL}/${id}`);
            const god = await res.json();
            inputIdEdit.value = god.id ?? "";
            inputNameEdit.value = god.nombre ?? "";
            inputDomainEdit.value = god.dominio ?? "";
            inputSimbolEdit.value = god.simbolo ?? "";
            inputPowerEdit.value = god.poder ?? "";
            inputCityEdit.value = god.ciudad ?? "";
        } catch(err) { console.error(err); }
        return;
    }
});

// Inicial: mostrar todos
getAllGods();
