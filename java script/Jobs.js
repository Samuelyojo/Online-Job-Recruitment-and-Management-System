
// Get the elements from the Jobs page
const searchForm = document.querySelector(".search-panel");
const keywordInput = document.getElementById("keyword");
const locationInput = document.getElementById("location");
const sortSelect = document.getElementById("sort");
const jobCount = document.getElementById("job-count");
const jobResults = document.querySelector(".job-results");
const filterGroups = document.querySelectorAll(".filter-group");
const jobCards = Array.from(document.querySelectorAll(".job-card"));

// Get the selected filters
function getSelectedFilters() {
    const selectedFilters = {};

    filterGroups.forEach(group => {
        const heading = group.querySelector("h4").textContent.trim();

        const selected = Array.from(
            group.querySelectorAll("input:checked")
        ).map(input => input.value.toLowerCase());

        if (selected.length > 0) {
            if (heading === "Job category") {
                selectedFilters.category = selected;
            } else if (heading === "Employment type") {
                selectedFilters.employment = selected;
            } else if (heading === "Workplace") {
                selectedFilters.workplace = selected;
            } else if (heading === "Experience") {
                selectedFilters.experience = selected;
            }
        }
    });

    return selectedFilters;
}

// Sort the job cards
function sortJobs() {
    let sortedCards = [...jobCards];

    if (sortSelect.value === "oldest") {
        sortedCards.reverse();
    } else if (sortSelect.value === "salary") {
        sortedCards.sort((a, b) => {
            return Number(b.dataset.salary) - Number(a.dataset.salary);
        });
    }

    sortedCards.forEach(card => {
        jobResults.appendChild(card);
    });
}

// Search and filter jobs
function filterJobs() {
    const keyword = keywordInput.value.trim().toLowerCase();
    const location = locationInput.value.trim().toLowerCase();
    const selectedFilters = getSelectedFilters();

    let visibleJobs = 0;

    jobCards.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const cardLocation = card.dataset.location.toLowerCase();

        let matches = true;

        // Keyword search
        if (keyword && !cardText.includes(keyword)) {
            matches = false;
        }

        // Location search
        if (location && !cardLocation.includes(location)) {
            matches = false;
        }

        // Category filter
        if (
            selectedFilters.category &&
            !selectedFilters.category.some(value =>
                card.dataset.category.toLowerCase().split(",").includes(value)
            )
        ) {
            matches = false;
        }

        // Employment type filter
        if (
            selectedFilters.employment &&
            !selectedFilters.employment.some(value =>
                card.dataset.employment.toLowerCase().split(",").includes(value)
            )
        ) {
            matches = false;
        }

        // Workplace filter
        if (
            selectedFilters.workplace &&
            !selectedFilters.workplace.some(value =>
                card.dataset.workplace.toLowerCase().split(",").includes(value)
            )
        ) {
            matches = false;
        }

        // Experience filter
        if (
            selectedFilters.experience &&
            !selectedFilters.experience.some(value =>
                card.dataset.experience.toLowerCase().split(",").includes(value)
            )
        ) {
            matches = false;
        }

        // Show or hide the job
        if (matches) {
            card.style.display = "";
            visibleJobs++;
        } else {
            card.style.display = "none";
        }
    });

    // Update the number of matching jobs
    jobCount.textContent = visibleJobs + (
        visibleJobs === 1 ? " job" : " jobs"
    );
}

// Search button
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterJobs();
});

// Filter checkboxes
filterGroups.forEach(group => {
    group.querySelectorAll("input[type='checkbox']").forEach(input => {
        input.addEventListener("change", filterJobs);
    });
});

// Sorting dropdown
sortSelect.addEventListener("change", function() {
    sortJobs();
    filterJobs();
});

// Initial job count
filterJobs();
