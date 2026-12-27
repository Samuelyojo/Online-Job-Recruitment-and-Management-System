const searchInput = document.getElementById("searchBar");
const cardsContainer = document.getElementById("feathered");

const allJobs = getjobs().filter(job => job.status === "Active");

function displayJobs(filteredList) {
  if (filteredList.length === 0) {
    cardsContainer.innerHTML = `<p style="padding: 20px;">No matching jobs found.</p>`;
    return;
  }

  cardsContainer.innerHTML = filteredList.slice(0,4)
    .map(job => `
      <div class="jobs">
        <h4>${job.title}</h4>
        <p>Description: ${job.description}</p>
      </div>
    `)
    .join("");
}

displayJobs(allJobs);

searchInput.addEventListener("input", (event) => {
  const keyWord = event.target.value.trim().toLowerCase();

  const matchingJobs = allJobs.filter(job =>
    (job.title || "").toLowerCase().includes(keyWord) ||
    (job.description || "").toLowerCase().includes(keyWord) ||
    (job.location || "").toLowerCase().includes(keyWord) ||
    (job.type || "").toLowerCase().includes(keyWord)
  );

  displayJobs(matchingJobs);
});
