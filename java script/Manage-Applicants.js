var sampleApplicants = [
    { title: "Backend Developer", fullDate: "Dec 2, 2026", status: "New",
      applicant: { fullname: "Abebe Taye", email: "abebe@example.com" } },
    { title: "Frontend Developer", fullDate: "Dec 1, 2026", status: "Under Review",
      applicant: { fullname: "Alemu Tadese", email: "alemu@example.com" } },
    { title: "Graphics Designer", fullDate: "Nov 29, 2026", status: "New",
      applicant: { fullname: "Hana Bekele", email: "hana@example.com" } },
    { title: "Backend Developer", fullDate: "Nov 27, 2026", status: "New",
      applicant: { fullname: "Samuel Worku", email: "samuel@example.com" } },
    { title: "Frontend Developer", fullDate: "Nov 25, 2026", status: "Rejected",
      applicant: { fullname: "Martha Girma", email: "martha@example.com" } }
];

if (!localStorage.getItem("sampleApplicants")) {
    localStorage.setItem("sampleApplicants", JSON.stringify(sampleApplicants));
}

var tableBody = document.querySelector(".applicants-section tbody");
var interviewList = document.getElementById("interview-list");

function getList(name) {
    return JSON.parse(localStorage.getItem(name)) || [];
}

function addRow(listName, index, app) {
    var status = app.status || "New";

    var colors = {
        "New": "status-new",
        "Under Review": "status-reviewing",
        "Interview": "status-interview",
        "Accepted": "status-accepted",
        "Rejected": "status-rejected"
    };

    var row = document.createElement("tr");
    row.innerHTML =
        "<td><strong>" + app.applicant.fullname + "</strong></td>" +
        "<td>" + app.title + "</td>" +
        "<td>" + app.fullDate + "</td>" +
        "<td><span class='status " + colors[status] + "'>" + status + "</span></td>" +
        "<td><a href='#' class='table-link'>Review</a></td>";

    tableBody.appendChild(row);

    row.querySelector("a").addEventListener("click", function (event) {
        event.preventDefault();
        showDetails(row, listName, index, app);
    });

    return row;
}

function showTable(openId) {
    tableBody.innerHTML = "";

    var lists = ["appliedJobs", "sampleApplicants"];
    var total = 0;
    var newOnes = 0;
    var interviews = 0;

    for (var i = 0; i < lists.length; i++) {
        var apps = getList(lists[i]);

        for (var k = 0; k < apps.length; k++) {
            var j = k;
            if (lists[i] == "appliedJobs") {
                j = apps.length - 1 - k;
            }

            var app = apps[j];
            if (!app.applicant) continue;

            var row = addRow(lists[i], j, app);

            if (app.status != "Rejected") total++;
            if (!app.status || app.status == "New") newOnes++;
            if (app.status == "Interview") interviews++;

            if (openId == lists[i] + j) {
                showDetails(row, lists[i], j, app);
            }
        }
    }

    var numbers = document.querySelectorAll(".summary-number");
    numbers[0].textContent = total;
    numbers[1].textContent = newOnes;
    numbers[2].textContent = interviews;
}

function showDetails(row, listName, index, app) {
    var next = row.nextElementSibling;
    if (next && next.className == "details-row") {
        next.remove();
        return;
    }

    var p = app.applicant;

    var detailsRow = document.createElement("tr");
    detailsRow.className = "details-row";
    detailsRow.innerHTML =
        "<td colspan='5'>" +
            "<p><b>Email:</b> " + p.email + "</p>" +
            "<p><b>Phone:</b> " + (p.phone || "Not given") + "</p>" +
            "<p><b>Location:</b> " + (p.location || "Not given") + "</p>" +
            "<p><b>Skills:</b> " + (p.skilllist || "Not given") + "</p>" +
            "<p><b>About:</b> " + (p.summarytext || "Not given") + "</p>" +
            "<div class='review-buttons'>" +
                "<button type='button' class='accept-btn'>Accept</button>" +
                "<button type='button' class='reject-btn'>Reject</button>" +
                "<button type='button' class='review-btn'>Under Review</button>" +
            "</div>" +
            "<div class='review-buttons'>" +
                "<input type='datetime-local' class='interview-date'>" +
                "<button type='button' class='interview-btn'>Set for Interview</button>" +
            "</div>" +
        "</td>";

    row.after(detailsRow);

    detailsRow.querySelector(".accept-btn").addEventListener("click", function () {
        changeStatus(listName, index, "Accepted");
    });

    detailsRow.querySelector(".reject-btn").addEventListener("click", function () {
        removeInterview(listName + index);
        changeStatus(listName, index, "Rejected");
    });

    detailsRow.querySelector(".review-btn").addEventListener("click", function () {
        changeStatus(listName, index, "Under Review");
    });

    detailsRow.querySelector(".interview-btn").addEventListener("click", function () {
        var date = detailsRow.querySelector(".interview-date").value;

        if (date == "") {
            alert("Please choose the interview date and time first.");
            return;
        }
        if (new Date(date) < new Date()) {
            alert("The interview date can not be in the past.");
            return;
        }

        removeInterview(listName + index);

        var interviews = getinterviews();
        interviews.push({
            id: "int-" + Date.now(),
            appId: listName + index,
            candidate: p.fullname,
            role: app.title,
            schedule: date,
            status: "Scheduled"
        });
        setinterviews(interviews);

        changeStatus(listName, index, "Interview");
        alert("Interview is scheduled.");
    });
}

function changeStatus(listName, index, newStatus) {
    var apps = getList(listName);
    apps[index].status = newStatus;
    localStorage.setItem(listName, JSON.stringify(apps));
    showTable(listName + index);
}

function removeInterview(appId) {
    var interviews = getinterviews().filter(function (item) {
        return item.appId != appId;
    });
    setinterviews(interviews);
}

function getTime(text) {
    return new Date(text.replace("AM", " AM").replace("PM", " PM")).getTime();
}

function showDate(text) {
    // dates from the date input have a "T" in the middle
    if (text.includes("T")) {
        return new Date(text).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
    }
    return text;
}

function showInterviews() {
    var interviews = getinterviews();

    interviews.sort(function (a, b) {
        return getTime(a.schedule) - getTime(b.schedule);
    });

    interviewList.innerHTML = "";

    if (interviews.length == 0) {
        interviewList.innerHTML = "<p>No interviews yet.</p>";
    }

    for (var i = 0; i < interviews.length; i++) {
        var box = document.createElement("div");
        box.innerHTML =
            "<h3>" + interviews[i].candidate + "</h3>" +
            "<p>" + interviews[i].role + ". " + showDate(interviews[i].schedule) + "</p>";
        interviewList.appendChild(box);
    }

    var cards = document.querySelectorAll(".Information-card h2");
    if (cards.length > 2) {
        cards[2].textContent = interviews.length;
    }
}

if (tableBody) {
    showTable();
}
function showTotalApplicants() {
    var apps = getList("appliedJobs").concat(getList("sampleApplicants"));
    var count = 0;

    for (var i = 0; i < apps.length; i++) {
        if (apps[i].applicant && apps[i].status != "Rejected") count++;
    }

    var cards = document.querySelectorAll(".Information-card h2");
    if (cards.length > 1) {
        cards[1].textContent = count;
    }
}

if (interviewList) {
    showInterviews();
    showTotalApplicants();
}