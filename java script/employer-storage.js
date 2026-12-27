
const initial_jobs=[{
    id:'job-1',
    title:'Backend Developer',
    type:'Full-time',
    location:'Addis Ababa',
    deadline:'2026-12-30',
    education:"Bachelor's Degree",
    salary:45000,
    applicants:12,
    status:'Active',
    description:'Build and maintain backend APIs and database services.'

},

{
    id:'job-2',
    title:'Frontend Developer',
    type:'Full-time',
    location:'Addis Ababa',
    deadline:'2026-12-30',
    education:"Bachelor's Degree",
    salary:42000,
    applicants:12,
    status:'Active',
    description:'Implement responsive interfaces and user workflows.'

},

{
    id:'job-3',
    title:'Graphics Designer',
    type:'Remote',
    location:'Addis Ababa',
    deadline:'2026-12-30',
    education:"Diploma",
    salary:28000,
    applicants:20,
    status:'Active',
    description:'Create brand assets, social graphics, and campaigin visuals.'

},

{
    id:'job-4',
    title:'UI/UX Designer',
    type:'Remote',
    location:'Addis Ababa',
    deadline:'2026-12-30',
    education:"Diploma",
    salary:28000,
    applicants:20,
    status:'Active',
    description:' Design clean web layouts'

}];

const initial_interviews=[
    {
        id:'int-1',
        candidate:'Abebe Taye',
        role:'Backend Developer',
        schedule: '2/11/2026 10:00AM',
        status:'Scheduled'
    },

    {
        id:'int-2',
        candidate:'Alemu Tadese',
        role:'Frontend Developer',
        schedule: '3/11/2026 2:00AM',
        status:'Scheduled'
    }

];

function load_employer_data(){
    if(!localStorage.getItem('Jobs')){
        localStorage.setItem('Jobs',JSON.stringify(initial_jobs));
    }
    if(!localStorage.getItem('interviews')){
        localStorage.setItem('interviews', JSON.stringify(initial_interviews));
    }
}

function getjobs(){
    load_employer_data();
    return JSON.parse(localStorage.getItem('Jobs'))
}

function setjobs(jobs){
    localStorage.setItem('Jobs',JSON.stringify(jobs));
}

function getinterviews(){
    load_employer_data();
    return JSON.parse(localStorage.getItem('interviews'))
}

function setinterviews(interview){
    localStorage.setItem('interviews',JSON.stringify(interview));
}
load_employer_data();