const defaultJobs = [
  {
    title: "Frontend Developer",
    description: "Description about the job: Build user interfaces.",
    image: "../assets/images/worker.png"
  },
  {
    title: "Backend Engineer",
    description: "Description about the job: Manage servers and APIs.",
    image: "../assets/images/worker.png"
  },
  {
    title: "UI/UX Designer",
    description: "Description about the job: Design clean web layouts.",
    image: "../assets/images/worker.png"
  },
  {
    title: "Database Admin",
    description: "Description about the job: Maintain SQL databases.",
    image: "../assets/images/worker.png"
  }
];


let jobs = JSON.parse(localStorage.getItem("hirehub-jobs")) || defaultJobs;