document.addEventListener("DOMContentLoaded", function () {

    // 1. GET STUDENT FROM URL
    const params = new URLSearchParams(window.location.search);
    const studentId = params.get("id") || "student2";

    // Check whether the shared data object exists
    if (typeof SkillBridge === "undefined") {
        console.error("SkillBridge data.js was not loaded.");
        return;
    }

    const student = SkillBridge.getUserById(studentId);

    // 2. CHECK IF STUDENT EXISTS
    if (!student) {
        const profilePage = document.querySelector(".profile-page");

        if (profilePage) {
            profilePage.innerHTML = `
                <section class="content-panel">
                    <h2>Student not found</h2>
                    <p>This student profile does not exist.</p>
                    <a href="explore.html">Back to Explore</a>
                </section>
            `;
        }

        console.error("Student not found:", studentId);
        return;
    }

    // 3. PERSONAL INFORMATION
    const nameElement = document.getElementById("profile-name");
    const departmentElement = document.getElementById("profile-department");
    const subtitleElement = document.getElementById("profile-subtitle");
    const introElement = document.getElementById("profile-intro");
    const universityElement = document.getElementById("profile-university");

    if (!nameElement || !departmentElement || !subtitleElement ||
        !introElement || !universityElement) {
        console.error("One or more personal information elements are missing from profile.html.");
        return;
    }

    nameElement.textContent = student.name || "Student";
    departmentElement.textContent = student.department || "Not specified";
    subtitleElement.textContent =
        (student.department ||  "Student") + " · " +
        (student.university || "University not specified");
    introElement.textContent = student.bio || "No introduction added yet.";
    universityElement.textContent = "⌖ " + (student.university || "Not specified");

    // 4. PROFILE IMAGE
    const profilePhoto = document.getElementById("profile-photo");

    if (profilePhoto) {
        if (student.image) {
            profilePhoto.src = "../assets/images/" + student.image;
            profilePhoto.alt = student.name + "'s profile photo";

            profilePhoto.onerror = function () {
                this.style.display = "none";
                console.error("Profile image could not be loaded:", student.image);
            };
        } else {
            profilePhoto.style.display = "none";
        }
    }

    // 5. ABOUT SECTION
    const aboutHeading = document.getElementById("about-heading");
    const aboutText = document.getElementById("about-text");

    if (aboutHeading) {
        aboutHeading.textContent = "About " + (student.name || "this student");
    }
if (aboutText) {
        aboutText.textContent = student.bio || "No information available yet.";
    }

    // 6. DISPLAY SKILLS
    function displaySkills(containerId, heading, skills, description) {

        const container = document.getElementById(containerId);

        if (!container) {
            console.error("Skill container not found:", containerId);
            return;
        }

        // Clear existing content
        container.replaceChildren();

        // Add heading
        const headingElement = document.createElement("span");
        headingElement.className = "skill-heading";
        headingElement.textContent = heading;
        container.appendChild(headingElement);

        // Check skills
        if (!Array.isArray(skills)) {
            skills = [];
        }

        if (skills.length === 0) {
            const message = document.createElement("p");
            message.textContent = "No skills added yet.";
            container.appendChild(message);
            return;
        }

        // Add skill title
        const title = document.createElement("h3");
        title.textContent = skills.join(", ");
        container.appendChild(title);

        // Add description
        const paragraph = document.createElement("p");
        paragraph.textContent = description;
        container.appendChild(paragraph);

        // Add individual skill pills
        skills.forEach(function (skill) {
            const pill = document.createElement("span");
            pill.className = "skill-pill";
            pill.textContent = skill;
            container.appendChild(pill);
        });
    }

    displaySkills(
        "teach-skill-box",
        "I CAN TEACH",
        student.skillsToTeach,
        "Skills this student can share with other learners."
    );

    displaySkills(
        "learn-skill-box",
        "I WANT TO LEARN",
        student.skillsToLearn,
        "Skills this student is interested in learning."
    );

    // 7. REQUEST PANEL
    const requestHeading = document.getElementById("request-heading");
    const requestDescription = document.getElementById("request-description");

    if (requestHeading) {
        requestHeading.textContent = "Learn with " + (student.name || "this student");
    }

    if (requestDescription) {
        requestDescription.textContent =
            "Tell " + (student.name || "this student") +
            " what you would like to learn. You can offer a skill in return, or simply ask for peer learning.";
    }

    // 8. UPDATE PAGE TITLE
    document.title = (student.name || "Student") + " | SkillBridge";

    console.log("Profile loaded successfully:", student);

});
