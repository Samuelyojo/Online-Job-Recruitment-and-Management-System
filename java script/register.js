const employerPart = document.getElementById("employerPart");
const actorType = document.getElementById("actorType");
const actorType2 = document.getElementById("actorType2");

function updateFormVisibility() {
  if (actorType2.checked) {
    employerPart.style.display = "block";
  } else {
    employerPart.style.display = "none";
  }
}

updateFormVisibility();

actorType.addEventListener("change", updateFormVisibility);
actorType2.addEventListener("change", updateFormVisibility);
