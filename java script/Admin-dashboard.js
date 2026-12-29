// Get all approve and reject buttons
let approveButtons = document.querySelectorAll(".approve-btn");
let rejectButtons = document.querySelectorAll(".reject-btn");

let pendingCount = document.getElementById("pending-count");


// Function to approve a company
function approveCompany(button) {

    let row = button.parentElement.parentElement;

    let status = row.children[3];

    status.textContent = "Approved";

    // Remove the action buttons
    button.parentElement.innerHTML = "Approved";

    // Reduce pending requests
    pendingCount.textContent =
        Number(pendingCount.textContent) - 1;

}

function rejectCompany(button) {

    let row = button.parentElement.parentElement;

    let status = row.children[3];

    status.textContent = "Rejected";

    // Remove the action buttons
    button.parentElement.innerHTML = "Rejected";

    // Reduce pending requests
    pendingCount.textContent =
        Number(pendingCount.textContent) - 1;

}

approveButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        approveCompany(button);

    });

});

rejectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        rejectCompany(button);

    });

});