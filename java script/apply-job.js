
function getList(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function addToList(key, item) {
    const list = getList(key);
    list.push(item);
    localStorage.setItem(key, JSON.stringify(list));
}

function increaseStat(labelText, amount) {
    document.querySelectorAll(".stat_card, .summary-card").forEach(card => {
        const label = card.querySelector(".stat_label, .summary-label");
        const number = card.querySelector(".stat_number, .summary-number");

        if (label.textContent.trim() === labelText) {
            number.textContent = Number(number.textContent) + amount;
        }
    });
}

if (document.querySelector("#fullname")) {
    const fieldIds = ["fullname", "email", "phone", "location", "linkedin", "website",
                      "summarytext", "skilllist", "role", "jobtype", "preflocation", "arrangement"];

    // Put previously saved values back into the inputs
    const savedProfile = JSON.parse(localStorage.getItem("seekerProfile"));

    if (savedProfile) {
        fieldIds.forEach(id => {
            document.getElementById(id).value = savedProfile[id];
        });
    }

    // Collect the values into one object and store it
    function saveProfile() {
        const profile = {};

        fieldIds.forEach(id => {
            profile[id] = document.getElementById(id).value.trim();
        });

        profile.education = [...document.querySelectorAll("#education li")]
            .map(item => item.textContent.trim());

        localStorage.setItem("seekerProfile", JSON.stringify(profile));
    }

    saveProfile(); // store the current values when the page opens

    // Save again when a Save button is clicked, without reloading
    document.querySelectorAll(".main form").forEach(form => {
        form.addEventListener("submit", event => {
            event.preventDefault();
            saveProfile();
        });
    });
}

const applyBtn = document.querySelector(".btn_apply");
const saveBtn = document.querySelector(".btn_save");

if (applyBtn && saveBtn) {
    const overview = document.querySelectorAll(".overview_value");

    const job = {
        title: document.querySelector(".job_header_title").textContent.trim(),
        company: document.querySelector(".job_header_company").textContent.trim(),
        salary: overview[0].textContent.trim(),
        type: overview[1].textContent.trim(), 
        url: "Job-Details.html" + location.search
    };

    function isStored(key) {
        return getList(key).some(item => item.title === job.title && item.company === job.company);
    }

    function markDone(button, text) {
        button.textContent = text;
        button.disabled = true;
    }

    if(isStored("appliedJobs")) 
        markDone(applyBtn, "Applied");
    if(isStored("savedJobs")) 
        markDone(saveBtn, "Saved");

    applyBtn.addEventListener("click", () => {
        const profile = JSON.parse(localStorage.getItem("seekerProfile"));

        if (!profile) {
            alert("Please open your Profile page first.");
            return;
        }

        const today = new Date();

        addToList("appliedJobs", {
            ...job,
            date: today.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            fullDate: today.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            applicant: profile
        });

        markDone(applyBtn, "Applied");
    });

    saveBtn.addEventListener("click", () => {
        addToList("savedJobs", job);
        markDone(saveBtn, "Saved");
    });
}

const dashboardTable = document.querySelector(".app_table tbody");
const jobCards = document.querySelector(".job_cards");

if (dashboardTable && jobCards) {
    const appliedJobs = getList("appliedJobs");
    const savedJobs = getList("savedJobs");

    appliedJobs.forEach(job => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${job.title}</td>
            <td>${job.company}</td>
            <td>${job.date}</td>
            <td>Applied</td>
            <td><a href="${job.url || "Job-Details.html"}" class="view_link">View</a></td>
        `;

        dashboardTable.prepend(row);
    });

    savedJobs.forEach(job => {
        const card = document.createElement("div");
        card.className = "job_card";

        card.innerHTML = `
            <h3 class="job_title">${job.title}</h3>
            <p class="job_company">${job.company}</p>
            <p class="job_type">${job.type}</p>
            <p class="job_salary">${job.salary}</p>
            <a href="${job.url || "Job-Details.html"}" class="view_link">View Job</a>
        `;

        jobCards.appendChild(card);
    });

    increaseStat("Applications", appliedJobs.length);
    increaseStat("Saved Jobs", savedJobs.length);
}

function showDetails(job, row) {
    // If it's already open, close it
    const next = row.nextElementSibling;
    if (next && next.classList.contains("details-row")) {
        next.remove();
        return;
    }

    const p = job.applicant;
    const intro = p.summarytext.split(". ")[0].replace(/\.$/, ""); // first sentence only

    const box = document.createElement("div");
    box.style.cssText = "padding: 12px 16px; border-left: 4px solid currentColor; line-height: 1.6;";
    box.textContent =
        `${p.fullname} from ${p.location} applied for the ${job.title} role. ` +
        `${intro}. ` +
        `Their skills include ${p.skilllist}. ` +
        `Contact them at ${p.email} or ${p.phone}.`;

    // A table needs a row and a cell to hold the div
    const detailsRow = document.createElement("tr");
    detailsRow.className = "details-row";

    const cell = document.createElement("td");
    cell.colSpan = 5; // stretch across all five columns
    cell.appendChild(box);
    detailsRow.appendChild(cell);

    row.after(detailsRow);
}

const applicantTable = document.querySelector(".applicants-section tbody");

if (applicantTable) {
    // Only applications that carry a profile
    const applications = getList("appliedJobs").filter(job => job.applicant);

    applications.forEach(job => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong></strong>
                <span class="applicant-email"></span>
            </td>
            <td>${job.title}</td>
            <td>${job.fullDate}</td>
            <td><span class="status status-new">New</span></td>
            <td><a class="table-link" href="#">Review</a></td>
        `;

        // textContent shows typed text safely
        row.querySelector("strong").textContent = job.applicant.fullname;
        row.querySelector(".applicant-email").textContent = job.applicant.email;

        row.querySelector(".table-link").addEventListener("click", event => {
            event.preventDefault();
            showDetails(job, row);
        });

        applicantTable.prepend(row);
    });

    increaseStat("Total applicants", applications.length);
    increaseStat("New applications", applications.length);
}