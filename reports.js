function showReportByStatus(allTasks) {
  const raportti = {
    eiAloitettu: 0,
    kesken: 0,
    valmis: 0,
    yhteensa: allTasks.length
  };

  for (let i = 0; i < allTasks.length; i++) {
    if (allTasks[i].status === "Not Started") {
      raportti.eiAloitettu++;
    } else if (allTasks[i].status === "In Progress") {
      raportti.kesken++;
    } else if (allTasks[i].status === "Done") {
      raportti.valmis++;
    }
  }

  return raportti;
}

function showSummary() {
  const r = showReportByStatus(tasks);

  let notStartedPercent = 0;
  let donePercent = 0;

  if (r.yhteensa > 0) {
    notStartedPercent = r.eiAloitettu / r.yhteensa * 100;
    donePercent = r.valmis / r.yhteensa * 100;
  }

  let message = "Mukavasti menee";

  if (notStartedPercent > 50) {
    message = "Sinulla on liikaa tekemättömiä tehtäviä";
  } else if (donePercent > 80) {
    message = "Olet ollut ahkera";
  }

  document.getElementById("reportArea").innerHTML =
    "Total: " + r.yhteensa + "<br>" +
    "Not Started: " + r.eiAloitettu + "<br>" +
    "In Progress: " + r.kesken + "<br>" +
    "Done: " + r.valmis + "<br>" +
    message;
}
