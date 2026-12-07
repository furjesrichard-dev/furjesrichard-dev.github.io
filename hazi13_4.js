class Dobokocka {
    constructor(renderTo) {
        this.utolsoDobasErteke = null;

        const szuloElem = document.querySelector(renderTo);
        this.elem = document.createElement("div");
        this.elem.classList.add("dobokocka");
        this.elem.textContent = "Még nem dobtunk";

        szuloElem.appendChild(this.elem);
    }

    dob() {
    this.utolsoDobasErteke = Math.floor(Math.random() * 6) + 1;
    this.elem.textContent = "";

    this.elem.classList.add("dobasAnimacio");

    setTimeout(() => {
        this.elem.textContent = this.utolsoDobasErteke;
        this.elem.classList.remove("dobasAnimacio");
    }, 450);

    return this.utolsoDobasErteke;
    }
}


const kockak = [
    new Dobokocka("#kockaTarolo"),
    new Dobokocka("#kockaTarolo"),
    new Dobokocka("#kockaTarolo"),
    new Dobokocka("#kockaTarolo"),
    new Dobokocka("#kockaTarolo")
];

setInterval(function () {
    for (let i = 0; i < kockak.length; i++) {
        kockak[i].dob();
    }
}, 3000);