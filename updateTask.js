//Funktio päivittää valitun tehtävän statustiedon sekä päivitysajankohdan
function updateTask() {
  var nimi = document.getElementById("updateTaskName").value;
  var uusiStatus = document.getElementById("newStatus").value;
  var loytyi = false;

  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].name == nimi) {
      tasks[i].status = uusiStatus;
      tasks[i].updated = new Date().toLocaleString();
      loytyi = true;
    }
  }

  if (loytyi == false) {
    alert("Tehtävää ei löytynyt");
  }
}
