const employerPart = document.getElementById("employerPart");
const Employee = document.getElementById("Employee");
const Recruiter = document.getElementById("Recruiter");

function updateFormVisibility() {
  if (Recruiter.checked) {
    employerPart.style.display = "block";
  } else {
    employerPart.style.display = "none";
  }
}

updateFormVisibility();

Employee.addEventListener("change", updateFormVisibility);
Recruiter.addEventListener("change", updateFormVisibility);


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

  const selectedRole = Recruiter.checked ? "employer" : "seeker";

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
