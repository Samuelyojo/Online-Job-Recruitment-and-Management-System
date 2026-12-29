// Get the elements from the HTML
let searchForm = document.querySelector(".search-panel");
let keywordInput = document.getElementById("keyword");
let locationInput = document.getElementById("location");

let jobCards = document.querySelectorAll(".job-card");
let checkboxes = document.querySelectorAll(".filter-group input");
let sortSelect = document.getElementById("sort");
let jobCount = document.getElementById("job-count");


function filterJobs() {

    let keyword = keywordInput.value.toLowerCase();
    let location = locationInput.value.toLowerCase();

    let visibleJobs = 0;

    jobCards.forEach(function(job) {

        let jobText = job.textContent.toLowerCase();
        let jobLocation = job.dataset.location.toLowerCase();
        let jobCategory = job.dataset.category;

        let matchesKeyword = jobText.includes(keyword);
        let matchesLocation = jobLocation.includes(location);

        let matchesFilters = true;

        // Check each filter group
        let filterGroups = document.querySelectorAll(".filter-group");

        filterGroups.forEach(function(group) {

            let selected = group.querySelectorAll("input:checked");

            if (selected.length > 0) {

                let match = false;

                selected.forEach(function(input) {

                    if (jobCategory === input.value ||
                        jobText.includes(input.value.toLowerCase())) {

                        match = true;

                    }

                });

                if (match === false) {
                    matchesFilters = false;
                }

            }

        });

        // Show or hide the job
        if (matchesKeyword && matchesLocation && matchesFilters) {

            job.style.display = "block";
            visibleJobs++;

        } else {

            job.style.display = "none";

        }

    });
    
    jobCount.textContent = visibleJobs + " jobs";

}

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    filterJobs();

});

checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", filterJobs);

});

sortSelect.addEventListener("change", function() {

    let jobResults = document.querySelector(".job-results");

    let jobsArray = Array.from(jobCards);

    if (sortSelect.value === "salary") {

        jobsArray.sort(function(a, b) {

            return Number(b.dataset.salary) - Number(a.dataset.salary);

        });

    }

    else if (sortSelect.value === "oldest") {

        jobsArray.reverse();

    }

    else {

        jobsArray.sort(function(a, b) {

            return Array.from(jobCards).indexOf(a) -
                   Array.from(jobCards).indexOf(b);

        });

    }

    // Put the sorted jobs back into the page
    jobsArray.forEach(function(job) {

        jobResults.appendChild(job);

    });

    filterJobs();

});

keywordInput.addEventListener("input", filterJobs);
locationInput.addEventListener("input", filterJobs);