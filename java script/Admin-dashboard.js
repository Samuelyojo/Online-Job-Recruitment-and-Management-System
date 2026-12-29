
// Get the pending requests counter
const pendingCount = document.getElementById("pending-count");

// Get all approval buttons
const approveButtons = document.querySelectorAll(".approve-btn");

// Get all rejection buttons
const rejectButtons = document.querySelectorAll(".reject-btn");

// Function to update a company request
function updateRequest(button, newStatus) {

    // Find the table row containing the clicked button
    const row = button.closest("tr");

    // Get the status column
    const statusCell = row.children[3];

    // Only update requests that are still pending
    if (statusCell.textContent.trim() !== "Pending") {
        return;
    }

    // Change the status
    statusCell.textContent = newStatus;

    // Update the pending requests counter
    let currentCount = Number(pendingCount.textContent);

    if (currentCount > 0) {
        pendingCount.textContent = currentCount - 1;
    }

    // Replace the action buttons with the final status
    const actionCell = row.children[4];
    actionCell.textContent = newStatus;
}

// Approve company requests
approveButtons.forEach(button => {
    button.addEventListener("click", function() {
        updateRequest(this, "Approved");
    });
});

// Reject company requests
rejectButtons.forEach(button => {
    button.addEventListener("click", function() {
        updateRequest(this, "Rejected");
    });
});
