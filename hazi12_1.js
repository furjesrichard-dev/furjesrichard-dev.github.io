
class Cica {
    constructor(neve, sulya, ehes) {
        this.nev = neve;
		this.suly = sulya;
		this.ehes = ehes;
    }

    eszik(etelMennyisege) {
    if (this.ehes) {
        this.suly += etelMennyisege;
        this.ehes = false;
        return true;
        }

    return false;
    }

    futkos() {
    this.suly -= 0.1;

    if (!this.ehes) {
        this.ehes = true;
    }
}
}

const cica = new Cica("Cirmi", 4, true);

console.log(cica.eszik(0.5));
console.log(cica.suly);
console.log(cica.ehes);



