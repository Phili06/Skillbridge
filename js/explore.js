document.addEventListener("DOMContentLoaded", function () {

    // 1. GET HTML ELEMENTS
    const exploreGrid = document.getElementById("explore-grid");
    const searchInput = document.getElementById("student-search");
    const searchButton = document.getElementById("search-button");
    const resultCount = document.getElementById("result-count");
    const categoryButtons = document.querySelectorAll(".category-button");

    // 2. GET STUDENTS
    if (typeof SkillBridge === "undefined") {
        console.error("SkillBridge data.js was not loaded.");
        exploreGrid.textContent = "Unable to load student information.";
        return;
    }

    const students = SkillBridge.getUsers().filter(function (user) {
        return user.role === "student";
    });

    let selectedCategory = "all";

    // 3. IDENTIFY SKILL CATEGORIES
    function getSkillCategory(skill) {

        const value = skill.toLowerCase();

        if (/graphic design|ui design|ux design|design|figma|photoshop/.test(value)) {
            return "design";
        }

        if (/python|java|javascript|html|css|programming|web|sql|database|coding|software|technology/.test(value)) {
            return "technology";
        }

        if (/english|french|amharic|language|conversation/.test(value)) {
            return "languages";
        }

        if (/business|accounting|excel|marketing|finance|management|entrepreneur/.test(value)) {
            return "business";
        }

        if (/photography|photo|video|editing|content|music|art|creative|story/.test(value)) {
            return "creative";
        }

        return "other";
    }

    // 4. GET ALL CATEGORIES FOR A STUDENT
    function getStudentCategories(student) {

        const skills = [
            ...(student.skillsToTeach || []),
            ...(student.skillsToLearn || [])
        ];

        return skills.map(getSkillCategory);
    }

    // 5. CREATE A STUDENT CARD
    function createStudentCard(student) {

        const card = document.createElement("article");
        card.className = "explore-card";

        const image = document.createElement("img");
        image.alt = student.name + "'s profile photo";

        if (student.image) {
            image.src = "../assets/images/" + student.image;
            image.onerror = function () {
                this.style.display = "none";
            };
        } else {
            image.style.display = "none";
        }

        const content = document.createElement("div");
        content.className = "explore-card-content";

        const categories = getStudentCategories(student);
        const category = categories.find(function (item) {
            return item !== "other";
        }) || "other";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = category.charAt(0).toUpperCase() + category.slice(1);

        const name = document.createElement("h3");
        name.textContent = student.name;

        const course = document.createElement("p");
        course.className = "student-course";
        course.textContent =
            (student.department || "Student") + " · " +
            (student.university || "University not specified");

        const description = document.createElement("p");
        description.className = "card-description";
        description.textContent = student.bio || "This student is ready to share and learn new skills.";

        // TEACHING SKILLS
        const teachLine = document.createElement("div");
        teachLine.className = "skill-line";

        const teachLabel = document.createElement("span");
        teachLabel.textContent = "TEACHES";

        const teachValue = document.createElement("b");
        teachValue.textContent =
            (student.skillsToTeach || []).join(", ") || "Not added yet";

        teachLine.append(teachLabel, teachValue);
      // LEARNING SKILLS
        const learnLine = document.createElement("div");
        learnLine.className = "skill-line";
const learnLabel = document.createElement("span");
        learnLabel.textContent = "WANTS TO LEARN";

        const learnValue = document.createElement("b");
        learnValue.textContent =
            (student.skillsToLearn || []).join(", ") || "Not added yet";

        learnLine.append(learnLabel, learnValue);

        // PROFILE BUTTON
        const profileLink = document.createElement("a");
        profileLink.className = "button button-outline full-button";
        profileLink.href = "profile.html?id=" + encodeURIComponent(student.id);
        profileLink.textContent = "View profile →";

        // ASSEMBLE CARD
        content.append(
            tag,
            name,
            course,
            description,
            teachLine,
            learnLine,
            profileLink
        );

        card.append(image, content);

        return card;
    }

    // 6. DISPLAY STUDENTS
    function displayStudents(list) {

        exploreGrid.replaceChildren();

        resultCount.textContent =
            "Showing " + list.length + " of " + students.length + " students";

        if (list.length === 0) {
            const message = document.createElement("p");
            message.className = "empty-state";
            message.textContent = "No students found. Try another search or category.";
            exploreGrid.appendChild(message);
            return;
        }

        list.forEach(function (student) {
            exploreGrid.appendChild(createStudentCard(student));
        });
    }

    // 7. SEARCH AND FILTER
    function filterStudents() {

        const searchTerm = searchInput.value.trim().toLowerCase();

        const filteredStudents = students.filter(function (student) {

            const allSkills = [
                ...(student.skillsToTeach || []),
                ...(student.skillsToLearn || [])
            ];

            const searchableText = [
                student.name,
                student.department,
                student.university,
                student.bio,
                ...allSkills
            ].join(" ").toLowerCase();

            const matchesSearch = searchableText.includes(searchTerm);

            const categories = getStudentCategories(student);

            const matchesCategory =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            return matchesSearch && matchesCategory;
        });

        displayStudents(filteredStudents);
    }

    // 8. SEARCH EVENTS
    searchInput.addEventListener("input", filterStudents);

    searchButton.addEventListener("click", filterStudents);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            filterStudents();
        }
    });

    // 9. CATEGORY FILTER EVENTS
    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            categoryButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            selectedCategory = button.dataset.category;

            filterStudents();
        });

    });

    // 10. INITIAL DISPLAY
    displayStudents(students);

    console.log("Explore page loaded successfully.");
    console.log("Students:", students.length);

});
