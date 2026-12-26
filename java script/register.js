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


///////////////////Form part////////////////

const regForm = document.getElementById("regForm");
const firstNameInput = document.getElementById("firstName"); 
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email"); 
const phoneNumInput = document.getElementById("phoneNum");
const usernameInput = document.getElementById("userName"); 
const passwordInput = document.getElementById("password");

const companyNameInput = document.getElementById("companyName");
const companyAddressInput = document.getElementById("companyAddress");
const companyWebInput = document.getElementById("companyWeb");

regForm.addEventListener("submit", (event) => {
  event.preventDefault(); 

  const selectedRole = actorType2.checked ? "employer" : "seeker";

  const newUser = {
    Fname: firstNameInput.value.trim(),
    Lname: lastNameInput.value.trim(),
    E_mail: emailInput.value,
    phoneNum: phoneNumInput.value,
    userName: usernameInput.value.trim(),
    password: passwordInput.value,
    role: selectedRole
  };

   if (selectedRole === "employer") {
    newUser.companyName = companyNameInput.value.trim();
    newUser.companyAdress = companyAddressInput.value.trim();
    newUser.companyWeb = companyWebInput.value.trim();
  }
  users.push(newUser);

  localStorage.setItem("hirehub-users", JSON.stringify(users));

  alert("Registration successful! You can now log in.");
  window.location.href = "login.html";
});
