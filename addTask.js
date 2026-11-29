// Apufunktio: lisää luvun eteen nollan, jos luku on pienempi kuin 10 (esim. 5 -> "05")
function lisaaNolla(luku) {
  if (luku < 10) {
    return "0" + luku;
  }
  return String(luku);
}

// Apufunktio: palauttaa nykyhetken muodossa pp.kk.vvvv hh:mm (minuutin tarkkuus)
// Tätä käytetään myös updateTask.js-tiedostossa
function haeNykyinenAika() {
  const nyt = new Date();

  const paiva = lisaaNolla(nyt.getDate());
  const kuukausi = lisaaNolla(nyt.getMonth() + 1); // kuukaudet alkavat nollasta
  const vuosi = nyt.getFullYear();
  const tunnit = lisaaNolla(nyt.getHours());
  const minuutit = lisaaNolla(nyt.getMinutes());

  return paiva + "." + kuukausi + "." + vuosi + " " + tunnit + ":" + minuutit;
}

// Funktiolla lisätään uusi tehtävä taulukkoon
function insertTask() {
  const input = document.getElementById("taskName");
  const name = input.value.trim();

  if (name === "") {
    alert("Please enter a task name.");
    return;
  }

  tasks.push({
    nimi: name,
    tila: "Not started",
    luotu: haeNykyinenAika(),
    paivitetty: null
  });

  input.value = "";
  refreshList();
}
