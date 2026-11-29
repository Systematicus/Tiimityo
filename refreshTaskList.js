//Funktio päivittää tehtävälistan (task list)
function refreshList() {
  var teksti = "";

  for (var i = 0; i < tasks.length; i++) {
    teksti = teksti + tasks[i].name + " - " + tasks[i].status + " - " + tasks[i].updated + "<br>";
  }

  document.getElementById("tasksList").innerHTML = teksti;
}
