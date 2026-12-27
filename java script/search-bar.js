const searchInput = document.getElementById("searchBar");
const cardsContainer = document.getElementById("feathered");

function displayJobs(filteredList) {
  if (filteredList.length === 0) {
    cardsContainer.innerHTML = `<p style="padding: 20px;">No matching jobs found.</p>`;
    return;
  }

  cardsContainer.innerHTML = filteredList.slice(0,4)
    .map(job => `
      <div class="jobs">
        <img src="${job.image}" alt="descriptive image about the job">
        <h4>${job.title}</h4>
        <p>${job.description}</p>
      </div>
    `)
    .join("");
}

displayJobs(jobs);

searchInput.addEventListener("input", (event) => {
  const keyWord = event.target.value.trim().toLowerCase();

  const matchingJobs = jobs.filter(job =>
    (job.title || "").toLowerCase().includes(keyWord) ||
    (job.description || "").toLowerCase().includes(keyWord)
  );

  displayJobs(matchingJobs);
});
