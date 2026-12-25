const user_name = document.getElementById("username");
const Password=document.getElementById("password");

const login= document.getElementById("loginBtn")
login.addEventListener("click", event => {
        auth();
       event.preventDefault();
});


const user = [
    {name:"sami",password:"12345",role:"admin"},
    {name:"zeki",password:"12345",role:"employer"},
    {name:"nati",password:"12345",role:"seeker"}
];


function auth(){
    let namebool= false;
    let passwordbool = false;
    let userrole;

  for (const u of user) {
  if (u.name === user_name.value && u.password === Password.value) {
    namebool = true;
    passwordbool = true;
    userrole = u.role;
    break; 
  }
}

    
    if (namebool && passwordbool) {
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