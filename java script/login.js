const user_name = document.getElementById("username");
const Password=document.getElementById("password");

const login= document.getElementById("loginBtn")
login.addEventListener("click", event => {
        auth();
       event.preventDefault();
});


function auth(){
    let userNamebool= false;
    let passwordbool = false;
    let userrole;

  for (const user of users) {
  if (user.userName === user_name.value && user.password === Password.value) {
    userNamebool = true;
    passwordbool = true;
    userrole = user.role;
    break; 
  }
}

    
    if (userNamebool && passwordbool) {
        if (userrole == "admin") {
            window.location.replace("Admin-Dashboard.html");
        } else if(userrole=="employer"){
                window.location.replace("Employer-Dashboard.html");
            }else if(userrole=="seeker"){
                window.location.replace("Job-Seeker-Dashboard.html");
            }
    }else{
        window.alert("Invalid password or username!")
        }
}