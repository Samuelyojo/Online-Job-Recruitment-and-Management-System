const jobData = {
    "frontend": {
        title: "Front-end Developer",
        company: "TechNova Solutions",
        meta: "Full-time • Remote • Mid-level • Posted 3 days ago",
        about: "We are looking for a creative Front-end Developer to join our product team. You will build fast, accessible, and responsive user interfaces that millions of people use every day.",
        responsibilities: [
            "Build and maintain responsive web pages using HTML, CSS, and JavaScript",
            "Turn design mockups into clean, reusable components",
            "Work with designers and back-end developers to ship features",
            "Test pages across browsers and screen sizes"
        ],
        requirements: [
            "Strong knowledge of HTML5 and CSS3",
            "Experience with JavaScript and a framework such as React",
            "Understanding of responsive design and accessibility",
            "Familiarity with Git"
        ],
        benefits: ["Health insurance", "Flexible working hours", "Learning and development budget", "Paid time off"],
        skills: ["HTML", "CSS", "JavaScript", "Git"],
        // Salary, Job Type, Location, Posted, Deadline
        overview: ["25k - 40k birr", "Full-time", "Remote", "Dec 3, 2026", "Dec 31, 2026"]
    },

    "ui-designer": {
        title: "Product & UI Designer",
        company: "Creative Labs",
        meta: "Full-time • Contract • On-site • Posted 5 days ago",
        about: "We are looking for a Product Designer who focuses on the overall experience of a product, solving user problems through research, strategy, functionality, and design, and a UI (User Interface) Designer who focuses on the visual appearance of a digital product, designing layouts, colors, typography and interactive elements to make interfaces attractive and user-friendly.",
        responsibilities: [
            "Understand user needs and identify problems.",
            "Design user-friendly interfaces and layouts.",
            "Create prototypes and wireframes.",
            "Collaborate with developers to implement designs."
        ],
        requirements: [
            "Knowledge of UI/UX design principles.",
            "Proficiency in Figma or Adobe XD.",
            "Creativity and problem-solving skills.",
            "Good communication and teamwork."
        ],
        benefits: ["Competitive salary.", "Flexible working environment.", "Learning and development budget", "Improved design and technical skills."],
        skills: ["Figma", "Adobe XD", "HTML", "CSS"],
        overview: ["Negotiable", "Full-time", "On-site", "Dec 3, 2026", "Dec 31, 2026"]
    }
};

if (document.querySelector(".job_header_title")) {
    const id = new URLSearchParams(location.search).get("id");
    const currentJob = jobData[id] || jobData["frontend"];

    document.querySelector(".job_header_title").textContent = currentJob.title;
    document.querySelector(".job_header_company").textContent = currentJob.company;
    document.querySelector(".job_header_meta").textContent = currentJob.meta;
    document.querySelector(".job_text").textContent = currentJob.about;

    // Responsibilities, Requirements, Benefits (in page order)
    const lists = document.querySelectorAll(".job_list");
    [currentJob.responsibilities, currentJob.requirements, currentJob.benefits].forEach((items, i) => {
        lists[i].innerHTML = items.map(text => `<li>${text}</li><br>`).join("");
    });

    document.querySelector(".skill_tags").innerHTML =
        currentJob.skills.map(skill => `<span class="skill_tag">${skill}</span>`).join(" ");

    document.querySelectorAll(".overview_value").forEach((value, i) => {
        value.textContent = currentJob.overview[i];
    });
}