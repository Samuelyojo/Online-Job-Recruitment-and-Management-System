
const tbody=document.getElementById('edit-jobs-body');
function render_edit_jobs_table(){
    if(!tbody) return;
    const jobs=getjobs();
    tbody.innerHTML = '';

    jobs.forEach((job)=> {
        const row = document.createElement('tr');
        row.innerHTML=`
            <td>${job.title}</td>
            <td>${job.location}. ${job.type}</td>
            <td>${job.applicants} Applicants</td>
            <td>${job.status}</td>
            <td><a class="edit-job-btn Post-a-New-Job-link" data-id="${job.id}">Edit</a></td>
        `;
        tbody.appendChild(row);
    })
}


function render_Dashboard_tbody(){
    const Dashboard_tbody=document.getElementById('Dashboard_tbody');
    if(!Dashboard_tbody) return;
    const jobz=getjobs();
    Dashboard_tbody.innerHTML = '';

    jobz.forEach((job)=> {
        const row = document.createElement('tr');
        row.innerHTML=`
            <td>${job.title}</td>
            <td>${job.location}. ${job.type}</td>
            <td>${job.applicants} Applicants</td>
            <td>${job.status}</td>
            <td><a href='Post-Job.html#job-titles' class="Post-a-New-Job-link"><span>🖋</span>Edit job</a></td> 
        `;
        Dashboard_tbody.appendChild(row);
    })
}
if(tbody){
    tbody.addEventListener('click', event=>{
    if(!tbody) return;
    const btn = event.target.closest('.edit-job-btn');
    if(!btn) return;
    const job_id= btn.dataset.id;
    const job=getjobs().find(jobx=>jobx.id===job_id);
    if(!job) return;
    const Title=document.getElementById('Job-Title')
    const Type=document.getElementById('Type');
    const ApplicationDeadline= document.getElementById('Application-Deadline');
    const Educationlevel=document.getElementById('Education-level');
    const Salary=document.getElementById('Salary');
    const location=document.getElementById('location');
    const JobDescription=document.getElementById('Job-Description'); 
    const submit_button=document.getElementById('submitbtn');
  
    document.getElementById('job-info').dataset.editing_job_id=job.id;
    submit_button.textContent='Update';

    Title.value= job.title;
    Type.value= job.type;
    ApplicationDeadline.value= job.deadline;
    Educationlevel.value=job.education;
    Salary.value=job.salary;
    location.value=job.location;
    JobDescription.value=job.description;
    
    window.alert('You are now in Edit mode, You can change Things in the form above.')
    
})
}

document.addEventListener('DOMContentLoaded', render_Dashboard_tbody);
document.addEventListener('DOMContentLoaded', render_edit_jobs_table);