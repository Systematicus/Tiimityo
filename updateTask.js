// Funktio päivittää valitun tehtävän statustiedon sekä päivitysajankohdan
function updateTask() {
  const nimi = document.getElementById("updateTaskName").value.trim();
  const uusiStatus = document.getElementById("newStatus").value;
  let loytyi = false;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].name === nimi) {
      tasks[i].status = uusiStatus;
      tasks[i].updated = new Date().toLocaleString();
      loytyi = true;
    }
  }

  if (!loytyi) {
    alert("Tehtävää ei löytynyt");
    return;
  }

  refreshList();
}
