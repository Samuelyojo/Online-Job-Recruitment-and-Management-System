

function render_edit_jobs_table(){
    const tbody=document.getElementById('edit-jobs-body')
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
            <td><button type="button" class="edit-job-btn" data-id="${job.id}">Edit</button></td>
        `;
        tbody.appendChild(row);
    })
}

document.addEventListener('DOMContentLoaded', render_edit_jobs_table);