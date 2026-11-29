function insertTask() {
  const input = document.getElementById("taskName");
  const name = input.value.trim();

  if (name === "") {
    return;
  }

  tasks.push({
    name: name,
    status: "Not Started",
    updated: new Date().toLocaleString(),
  });

  input.value = "";
  refreshList();
}
