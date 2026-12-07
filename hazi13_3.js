

const bejegyzesValaszto = document.querySelector("#bejegyzesValaszto");
const listazGomb = document.querySelector("#listazGomb");
const kommentLista = document.querySelector("#kommentLista");

async function bejegyzeseketBetolt() {
    try {
        const valasz = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        const bejegyzesek = await valasz.json();

        for (let i = 0; i < bejegyzesek.length; i++) {
            const opcio = document.createElement("option");
            opcio.value = bejegyzesek[i].id;
            opcio.textContent = bejegyzesek[i].title;
            bejegyzesValaszto.appendChild(opcio);
        }
    } catch (hiba) {
        console.log("Nem sikerült betölteni a bejegyzéseket:", hiba);
    }
}

bejegyzeseketBetolt();

listazGomb.addEventListener("click", async function () {
    kommentLista.textContent = "";

    const bejegyzesId = bejegyzesValaszto.value;

    try {
        const valasz = await fetch(
            "https://jsonplaceholder.typicode.com/posts/" +
            bejegyzesId +
            "/comments"
        );

        const kommentek = await valasz.json();

        for (let i = 0; i < kommentek.length; i++) {
            const listaElem = document.createElement("li");
            listaElem.textContent =
                kommentek[i].name + " (" + kommentek[i].email + "): " +
                kommentek[i].body;

            kommentLista.appendChild(listaElem);
        }
    } catch (hiba) {
        kommentLista.textContent = "Nem sikerült betölteni a kommenteket.";
        console.log(hiba);
    }
});