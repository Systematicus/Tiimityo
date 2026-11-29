//Funktio koostaa tiedon, kuinka moni tehtävistä on
//Not started
//In progress ja
//Done tilassa
//Tieto palautetaan sitä kutsuneelle taholle
function showReportByStatus(allTasks) {
  const raportti = {
    eiAloitettu: 0,
    kesken: 0,
    valmis: 0,
    yhteensa: allTasks.length,
  };
 
  for (let i = 0; i < allTasks.length; i++) {
    if (allTasks[i].tila === "Not started") {
      raportti.eiAloitettu++;
    } else if (allTasks[i].tila === "In progress") {
      raportti.kesken++;
    } else if (allTasks[i].tila === "Done") {
      raportti.valmis++;
    }
  }
 
  return raportti;
}
 
