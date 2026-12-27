const defaultUsers = [
    {   Fname: "samuel", 
        Lname: "Yosef", 
        E_mail: "sami@gmail.com", 
        phoneNum: "0978451296" , userName: "samiYo" ,password: "12345", role: "admin" },
    {   Fname: "Zeki", 
        Lname: "last", 
        E_mail: "zeki@gmail.com" , 
        phoneNum: "0978451296", userName: "zekiYO" , password: "12345", role: "seeker" },
    {   Fname: "Nati", 
        Lname: "last", 
        E_mail: "nati@gmail.com" , 
        phoneNum: "0978451296", userName: "natiYo", password: "12345", role: "employer", 
        companyName: "Nati's company", companyAdress: "Lafto", companyWeb: "Naticomp.com" }
];

// the browseer load from hirehub-users or defaultUsers when it start the first time
let users = JSON.parse(localStorage.getItem("hirehub-users")) || defaultUsers;
