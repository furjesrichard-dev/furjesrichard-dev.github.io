
class Auto {
    constructor(rendszam, tankMeret, fogyasztas, megtettKm) {
        this.rendszam = rendszam;
        this.tankMeret = tankMeret;
        this.fogyasztas = fogyasztas;
        this.megtettKm = megtettKm;

        this.uzemanyag = 0;
        this.szerviz();
    }

    tankol(liter) {
        if (this.uzemanyag + liter <= this.tankMeret) {
            this.uzemanyag += liter;
            return true;
        }

        return false;
    }

    szerviz() {
        this.szervizOtaKm = 0;
    }

    szaguld(tavolsag) {
    if (this.szervizOtaKm >= 10000) {
        return "szerviz";
    }

    const szuksegesUzemanyag = tavolsag * this.fogyasztas / 100;

    if (this.uzemanyag < szuksegesUzemanyag) {
        return "tankolj";
    }

    this.uzemanyag -= szuksegesUzemanyag;
    this.megtettKm += tavolsag;
    this.szervizOtaKm += tavolsag;

    return "siker";
    }
}

