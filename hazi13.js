/*
	1. //-[A "Megbízhatatlan Futár" (Siker és hiba kezelése)]-//
    A való életben az aszinkron kérések (például egy hálózati adatlekérés) néha elbuknak. Ezt a resolve és reject ágakkal tudjuk lekezelni.

    A feladat:
      Készíts egy Promise-t, amely egy csomagkiszállítást szimulál. A kiszállítás 1 másodpercig tart. 
      Legyen 50% esélye annak, hogy sikeres (ekkor hívódjon meg a resolve), és 50% esélye, hogy sikertelen (ekkor a reject). 
      Használj .then() és .catch() blokkokat a hívás eredményének kiírásához.
*/

const csomag = new Promise(function (resolve, reject) {
    setTimeout(function () {
        if (Math.random() > 0.5) {
            resolve("Kézbesítve");
        } else {
            reject("Elakadt");
        }
    }, 1000);
});

csomag
    .then(function (eredmeny) {
        console.log(eredmeny);
    })
    .catch(function (hiba) {
        console.log(hiba);
    }); 

/*
	2. //-[delay]-//
	A legtöbb programozási nyelvben létezik egy beépített sleep függvény, ami megállítja a kód futását egy kis időre. 
  A JavaScriptben ezt nekünk kell megírnunk egy Promise és a setTimeout segítségével.

  A feladat:
    Írj egy delay(ms) nevű függvényt, amely egy Promise-szal tér vissza, és pontosan a megadott milliszekundum letelte után teljesül (resolve).
    A delay metódust teszteljétek egy aszinkron környezetben.
    pl: 
      await delay(3500);
      alert('Hello');
    A fenti példában 3.5 mp múlva jelenik meg a "Hello" üzenet.
*/
function delay(ms) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve();
        }, ms);
    });
}
async function uzenetetMutat() {
    await delay(3500);
    alert("Hello!");
}

uzenetetMutat();
