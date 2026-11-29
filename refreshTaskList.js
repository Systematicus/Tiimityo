//Funktio päivittää tehtävälistan (task list)
function refresh() {
  var teksti = "";

  for (var i = 0; i < tasks.length; i++) {
    teksti = teksti + tasks[i].nimi + " - " + tasks[i].tila + " - " + tasks[i].paivitetty + "<br>";
  }

  document.getElementById("tasksList").innerHTML = teksti;
}
