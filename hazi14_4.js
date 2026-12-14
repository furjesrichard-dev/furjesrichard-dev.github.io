let kepTomb = [
    "IMG/IMG_1.jpg",
    "IMG/IMG_2.jpg",
    "IMG/IMG_3.jpg",
    "IMG/IMG_4.jpg",
    "IMG/IMG_5.jpg"
];

let kepIndex = 0;

function kepBetoltese() {
    const kepElem = document.getElementById("kep");
    kepElem.src = kepTomb[kepIndex];
}

kepBetoltese();

document.getElementById("elozo").addEventListener("click", () => {
    if (kepIndex > 0) {
        kepIndex--;
        kepBetoltese();
    }
});

document.getElementById("kovetkezo").addEventListener("click", () => {
    if (kepIndex < kepTomb.length - 1) {
        kepIndex++;
        kepBetoltese();
    }
});