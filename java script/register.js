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

const employerPart = document.getElementById("employerPart");
const Employee = document.getElementById("Employee");
const Recruiter = document.getElementById("Recruiter");

function updateFormVisibility() {
  if (Recruiter.checked) {
    employerPart.style.display = "block";
      companyNameInput.required = true;
      companyAddressInput.required = true;
      companyWebInput.required = true;
  } else {
    employerPart.style.display = "none";
      companyNameInput.required = false;
      companyAddressInput.required = false;
      companyWebInput.required = false;
  }
}

updateFormVisibility();

Employee.addEventListener("change", updateFormVisibility);
Recruiter.addEventListener("change", updateFormVisibility);


///////////////////Form part////////////////
phoneNumInput.addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/(?!^\+)[^0-9]/g, "");
});

regForm.addEventListener("submit", (event) => {
  event.preventDefault(); 

  const selectedRole = Recruiter.checked ? "employer" : "seeker";
  
  const phone = phoneNumInput.value.trim();
  const phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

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
