document.addEventListener("DOMContentLoaded", function () {

    // 1. Get the currently logged-in student
    const currentUser = SkillBridge.getCurrentUser();

    // 2. Protect the dashboard
    // If nobody is logged in, redirect to the login page.
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    // 3. Get dashboard elements
    const userName = document.getElementById("dashboard-user-name");

    const teachingCount = document.getElementById("teaching-count");
    const learningCount = document.getElementById("learning-count");

    const teachingSkillsContainer = document.getElementById("teaching-skills");
    const learningSkillsContainer = document.getElementById("learning-skills");

    const profileLink = document.getElementById("dashboard-profile-link");


    // 4. Display the student's name
    userName.textContent = currentUser.name;


    // 5. Get the student's skills
    const skillsToTeach = currentUser.skillsToTeach || [];
    const skillsToLearn = currentUser.skillsToLearn || [];


    // 6. Display skill counts
    teachingCount.textContent = skillsToTeach.length;
    learningCount.textContent = skillsToLearn.length;


    // 7. Function to display skill tags
    function displaySkills(skills, container) {

        // Clear existing content
        container.textContent = "";

        // Check if the student has any skills
        if (skills.length === 0) {
            const message = document.createElement("span");
            message.textContent = "No skills added yet.";
            container.appendChild(message);
            return;
        }

        // Create a tag for each skill
        skills.forEach(function (skill) {

            const skillTag = document.createElement("span");

            skillTag.textContent = skill;

            container.appendChild(skillTag);

        });
    }


    // 8. Display teaching and learning skills
    displaySkills(skillsToTeach, teachingSkillsContainer);
    displaySkills(skillsToLearn, learningSkillsContainer);


    // 9. Update the profile link
    profileLink.href = "profile.html?id=" + currentUser.id;

});
