document.addEventListener("DOMContentLoaded", () => {
// Get the current page's forms
const registerForm = document.querySelector(".register-form");
const loginForm = document.querySelector(".auth-form:not(.register-form)");

// ========================================
// REGISTRATION
// ========================================

if (registerForm) {

    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("full-name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const university = document.getElementById("university").value.trim();
        const department = document.getElementById("department").value.trim();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        const teachSkill = document.getElementById("teach-skill").value.trim();
        const learnSkill = document.getElementById("learn-skill").value.trim();
        const bio = document.getElementById("about-you").value.trim();

        // Check password confirmation
        if (password !== confirmPassword) {
            alert("Passwords do not match. Please try again.");
            return;
        }

        // Check existing email
        if (SkillBridge.getUserByEmail(email)) {
            alert("This email is already registered. Please log in.");
            return;
        }

        // Create new student
        const newStudent = {
            id: "student_" + Date.now(),
            name: name,
            email: email,
            university: university,
            department: department,
            password: password,
            skillsToTeach: [teachSkill],
            skillsToLearn: [learnSkill],
            bio: bio,
            image: "",
            role: "student"
        };

        // Save student
        const users = SkillBridge.getUsers();
        users.push(newStudent);

        if (!SkillBridge.saveUsers(users)) {
            alert("Registration could not be saved. Please try again.");
            return;
        }

        alert("Registration successful! You can now log in.");

        // Redirect to login page
        window.location.href = "login.html";
    });

}

// ========================================
// LOGIN
// ========================================

if (loginForm) {

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        // Find registered student
        const student = SkillBridge.getUserByEmail(email);

        if (!student || student.password !== password) {
            alert("Incorrect email or password.");
            return;
        }

        // Save login session
        SkillBridge.setCurrentUser(student.id);

        alert("Welcome back, " + student.name + "!");

        // Redirect to dashboard
        window.location.href = "dashboard.html";
    });

}
});
