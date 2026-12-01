
class Tomb {
    constructor(elemek) {
        this.elemek = elemek;
    }

    osszeg() {
        let osszeg = 0;
        for (let i = 0; i< this.elemek.length; i++) {
            osszeg += this.elemek[i];
        }
        return osszeg;  
    }
    
    atlag() {
        return this.osszeg() / this.elemek.length;
    }

    minimum() {
    let min = this.elemek[0];

    for (let i = 1; i < this.elemek.length; i++) {
        if (this.elemek[i] < min) {
            min = this.elemek[i];
        }
    }

    return min;
    }

    maximum() {
    let max = this.elemek[0];

    for (let i = 1; i < this.elemek.length; i++) {
        if (this.elemek[i] > max) {
            max = this.elemek[i];
        }
    }

    return max;
    }
    
    hianyzoElemekeIn(masikTomb) {
    for (let i = 0; i < masikTomb.elemek.length; i++) {
        let benneVan = false;

            for (let j = 0; j < this.elemek.length; j++) {
                if (this.elemek[j] === masikTomb.elemek[i]) {
                    benneVan = true;
                }
            }

            if (benneVan === false) {
                this.elemek.push(masikTomb.elemek[i]);
            }
        }
    }
}