// Create a new paragraph dynamically
// ======================================

const newProjectInfo =
    document.createElement("p");

newProjectInfo.innerText =
    "Recently, I completed several JavaScript projects involving DOM manipulation, event handling, and GitHub Pages deployment.";

document.getElementById("about")
    .appendChild(newProjectInfo);

// Modify existing elements

const aboutHeading =
    document.querySelector("#about h2");

aboutHeading.innerText =
    "About Me & Career Goals";

const featuredSection =
    document.getElementById("featured");

featuredSection.style.border =
    "3px solid #0055aa";
    

// Display Skills Using a Loop
// ======================================

const skills = [

    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "GitHub"

];

const skillsList =
    document.getElementById("skillsList");

skills.forEach(function(skill) {

    const li =
        document.createElement("li");

    li.innerText = skill;

    skillsList.appendChild(li);

});

// Timed notification

setTimeout(function() {

    const notification =
        document.createElement("p");

    notification.innerText =
        "Welcome! Thanks for visiting my portfolio.";

    notification.style.backgroundColor =
        "#62b5ca";

    notification.style.padding =
        "10px";

    notification.style.textAlign =
        "center";

    document.body.prepend(notification);

}, 2000);

// Dark Mode
// ======================================

const darkModeToggle =
    document.getElementById(
        "darkMode"
    );


// Load saved preference

if (
    localStorage.getItem(
        "darkMode"
    ) === "enabled"
) {

    document.body.classList.add(
        "dark-mode"
    );

    darkModeToggle.checked =
        true;

}


// Save preference

darkModeToggle.addEventListener(
    "change",
    function() {

        document.body.classList.toggle(
            "dark-mode"
        );

        if (
            document.body.classList.contains(
                "dark-mode"
            )
        ) {

            localStorage.setItem(
                "darkMode",
                "enabled"
            );

        }
        else {

            localStorage.setItem(
                "darkMode",
                "disabled"
            );

        }

    }
);

// Close modal
// ======================================
document.getElementById(
    "closeModal"
).addEventListener(
    "click",
    function() {

        document.getElementById(
            "welcomeModal"
        ).style.display =
            "none";

    }
);

// Project Objects and Array
// ======================================

const projects = [

    {
        title: "HTML & CSS Portfolio",
        summary: "A portfolio project demonstrating responsive layout design using HTML and CSS.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=300&q=80",
        link: "https://github.com"
    },

    {
        title: "JavaScript Applications",
        summary: "Interactive web applications using JavaScript, variables, events, and user input.",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=300&q=80",
        link: "https://github.com"
    },

    {
        title: "Software Development",
        summary: "Programming projects focused on problem solving, debugging, and software development fundamentals.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80",
        link: "https://github.com"
    }

];

// Store and Retrieve Project Information
// ======================================

// Check whether project data is already saved

let storedProjects = sessionStorage.getItem("portfolioProjects");

let projectData;

if (storedProjects === null) {

    // Convert array to JSON and save it
    sessionStorage.setItem(
        "portfolioProjects",
        JSON.stringify(projects)
    );

    projectData = projects;

} else {

    // Retrieve saved data and convert it back into objects
    projectData = JSON.parse(storedProjects);

}

// Featured Content Logic
// ======================================

var projectCount = projectData.length;

if (projectCount < 3) {

    document.getElementById("resources")
        .style.display = "block";

    document.getElementById("projectsContent")
        .style.display = "block";

}
else {

    document.getElementById("resources")
        .style.display = "none";

}

// Dynamically Display Projects
// ======================================

// Select the project container
const projectContainer =
    document.getElementById("projectContainer");

// Loop through the project objects
projectData.forEach(function(project) {

    // Create project card
    const card = document.createElement("div");
    card.className = "project-card";

    // Create project image
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;
    image.className = "project-image";
    // Make the project image clickable
    const imageLink = document.createElement("a");

    imageLink.href = project.link;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";

    // Place the image inside the link
    imageLink.appendChild(image);

    // Create project title
    const title = document.createElement("h3");
    title.textContent = project.title;

    // Create project summary
    const summary = document.createElement("p");
    summary.textContent = project.summary;

    // Create GitHub link
    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "View Project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Add elements to project card
    card.appendChild(imageLink);
    card.appendChild(title);
    card.appendChild(summary);
    card.appendChild(link);

    // Display card on webpage
    projectContainer.appendChild(card);

});

// Contact Form Submission
// ======================================

document.getElementById(
    "submitButton"
).addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const subject =
            document.getElementById("subject").value;

        const message =
            document.getElementById("message").value;

        // Validate form

        if (
            name.trim() === "" ||
            email.trim() === "" ||
            subject.trim() === "" ||
            message.trim() === ""
        ) {

            alert(
                "Please complete all fields before submitting the form."
            );

            return;
        }

        const formMessage =
            document.getElementById(
                "formMessage"
            );

        formMessage.innerText =
            "Sending message...";

        setTimeout(function() {

            formMessage.innerText =
                "Message sent successfully! Thank you, " +
                name + ".";

        }, 3000);

    }
);