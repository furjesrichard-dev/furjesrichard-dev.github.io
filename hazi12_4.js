class Kor {
    constructor(sugar, x, y, hatterSzin) {
        this.sugar = sugar;
        this.x = x;
        this.y = y;
        this.hatterSzin = hatterSzin;

        this.elem = document.createElement("div");
        this.elem.classList.add("kor");
        this.elem.style.width = this.sugar * 2 + "px";
        this.elem.style.height = this.sugar * 2 + "px";
        this.elem.style.backgroundColor = this.hatterSzin;
        this.elem.style.left = this.x + "px";
        this.elem.style.top = this.y + "px";

        document.body.appendChild(this.elem);
    }

    moveToXY(x, y) {
        this.x = x;
        this.y = y;
        this.elem.style.left = this.x + "px";
        this.elem.style.top = this.y + "px";
    }
}

// Az osztályon kívül hozzuk létre a példányt és kezeljük a gombot:
const kor1 = new Kor(30, 100, 100, "tomato");
const mozgatGomb = document.querySelector("#mozgatGomb");

mozgatGomb.addEventListener("click", function () {
    kor1.moveToXY(300, 200);
});