function insertTask() {
  const input = document.getElementById("taskName");
  const name = input.value.trim();

  if (name === "") {
    return;
  }

  tasks.push({ nimi: name, tila: "Not Started" });

  document.getElementById("tasksList").innerHTML += "<p>" + name + " - Not Started</p>";

  input.value = "";
