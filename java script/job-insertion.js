const Form=document.getElementById('job-info');
Form.addEventListener('submit',(event =>{
    event.preventDefault();
    const Title=document.getElementById('Job-Title').value.trim();
    const Type=document.getElementById('Type').value;
    const ApplicationDeadline= document.getElementById('Application-Deadline').value;
    const Educationlevel=document.getElementById('Education-level').value;
    const Salary=Number(document.getElementById('Salary').value.trim());
    const location=document.getElementById('location').value.trim();
    const JobDescription=document.getElementById('Job-Description').value.trim();

    if(Title==''||ApplicationDeadline==''||location==''||JobDescription==''){
        window.alert("Enter the required fields");
        return;
    }
    if(Salary<=0){
        window.alert("salary cant be lower than 0");
        return;
    }
   const job={
    id:'job-'+Date.now(),
    title:Title,
    type:Type,
    location:location,
    deadline:ApplicationDeadline,
    education:Educationlevel,
    salary:Salary,
    applicants:0,
    status:'Active',
    description:JobDescription
   };
   const jobs=getjobs();
   jobs.push(job);
    setjobs(jobs);
    render_edit_jobs_table();
    Form.reset();
    
    

}));
