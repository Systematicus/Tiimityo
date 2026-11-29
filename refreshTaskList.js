// Funktio päivittää tehtävälistan (task list)
function refreshList() {
  const container = document.getElementById("tasksList");

  if (tasks.length === 0) {
    container.innerHTML = "No tasks yet.";
    return;
  }

  let teksti = "";
  for (let i = 0; i < tasks.length; i++) {
    teksti += tasks[i].name + " - " + tasks[i].status + " - " + tasks[i].updated + "<br>";
  }

  container.innerHTML = teksti;
}
