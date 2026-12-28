const jobs = [
    {
        title: "Software Developer",
        company: "TCS",
        location: "Chennai",
        salary: "₹20,000 - ₹30,000",
        type: "Full Time"
    },
    {
        title: "Data Analyst",
        company: "Infosys",
        location: "Bangalore",
        salary: "₹18,000 - ₹25,000",
        type: "Full Time"
    },
    {
        title: "HR Assistant",
        company: "Wipro",
        location: "Chennai",
        salary: "₹15,000 - ₹20,000",
        type: "Full Time"
    },
    {
        title: "Web Designer",
        company: "Tech Solutions",
        location: "Coimbatore",
        salary: "₹15,000 - ₹22,000",
        type: "Part Time"
    },
    {
        title: "Account Assistant",
        company: "ABC Company",
        location: "Chennai",
        salary: "₹12,000 - ₹18,000",
        type: "Full Time"
    }
];

function displayJobs(jobData) {
    const jobList = document.getElementById("jobList");

    jobList.innerHTML = "";

    if (jobData.length === 0) {
        jobList.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobData.forEach(function(job) {
        jobList.innerHTML += `
            <div class="job-card">
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Salary:</strong> ${job.salary}</p>
                <p><strong>Job Type:</strong> ${job.type}</p>
                <button onclick="applyJob('${job.title}')">
                    Apply Now
                </button>
            </div>
        `;
    });
}

function searchJobs() {
    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const filteredJobs = jobs.filter(function(job) {
        return job.title.toLowerCase().includes(searchValue) ||
               job.location.toLowerCase().includes(searchValue);
    });

    displayJobs(filteredJobs);
}

function applyJob(jobTitle) {
    document.getElementById("selectedJob").textContent =
        "Applying for: " + jobTitle;

    document.getElementById("applicationSection").style.display =
        "block";

    document.getElementById("applicationSection").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("applicationForm").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const application = {
            job: document.getElementById("selectedJob").textContent,
            name: document.getElementById("applicantName").value,
            email: document.getElementById("applicantEmail").value,
            phone: document.getElementById("applicantPhone").value
        };

        let applications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        alert("Application submitted successfully!");

        document.getElementById("applicationForm").reset();

        document.getElementById("applicationSection").style.display =
            "none";
    }
);


displayJobs(jobs); 