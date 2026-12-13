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


// Featured Content Logic
// ======================================

var projectCount = 3;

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