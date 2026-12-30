const SkillBridge = (() => {
const STORAGE_KEYS = {
    users: "skillbridge_users",
    requests: "skillbridge_requests",
    connections: "skillbridge_connections",
    currentUser: "skillbridge_current_user"
};

// Initial demonstration students
const initialStudents = [
    {
        id: "student1",
        name: "Abel",
        email: "abel@example.com",
        university: "Addis Ababa University",
        department: "Computer Science",
        skillsToTeach: ["Python", "HTML"],
        skillsToLearn: ["Graphic Design"],
        bio: "Interested in programming, technology and creative projects.",
        image: "Abel.jpg",
        role: "student"
    },
    {
        id: "student2",
        name: "Hana",
        email: "hana@example.com",
        university: "Addis Ababa University",
        department: "Graphic Design",
        skillsToTeach: ["Graphic Design", "UI Design"],
        skillsToLearn: ["Python"],
        bio: "Creative designer interested in technology and visual communication.",
        image: "Hana.jpg",
        role: "student"
    },
    {
        id: "student3",
        name: "Daniel",
        email: "daniel@example.com",
        university: "Bahir Dar University",
        department: "Photography",
        skillsToTeach: ["Photography", "Photo Editing"],
        skillsToLearn: ["Web Development"],
        bio: "Passionate about photography and digital creativity.",
        image: "Daniel.jpg",
        role: "student"
    },
    {
        id: "student4",
        name: "Mimi",
        email: "mimi@example.com",
        university: "Addis Ababa University",
        department: "Information Technology",
        skillsToTeach: ["UI/UX Design", "Figma"],
        skillsToLearn: ["Photography"],
        bio: "Interested in designing useful and beautiful digital experiences.",
        image: "Mimi.jpg",
        role: "student"
    },
    {
        id: "student5",
        name: "Rahel",
        email: "rahel@example.com",
        university: "Hawassa University",
        department: "Computer Science",
        skillsToTeach: ["Java", "SQL"],
        skillsToLearn: ["UI/UX Design"],
        bio: "Enjoys software development and learning new technologies.",
        image: "Rahel.jpg",
        role: "student"
    },
    {
        id: "student6",
        name: "Selam",
        email: "selam@example.com",
        university: "Jimma University",
        department: "Media Studies",
        skillsToTeach: ["Video Editing", "Content Creation"],
        skillsToLearn: ["Java"],
        bio: "Interested in digital media, storytelling and creative technology.",
        image: "Selam.jpg",
        role: "student"
    }
];

// Read information from LocalStorage
function getData(key, fallback = []) {
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : fallback;
    } catch (error) {
        console.error("Error reading stored data:", error);
        return fallback;
    }
}

// Save information to LocalStorage
function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Error saving data:", error);
        return false;
    }
}

// Initialize the application data
function initialize() {

    if (localStorage.getItem(STORAGE_KEYS.users) === null) {
        saveData(STORAGE_KEYS.users, initialStudents);
    }

    if (localStorage.getItem(STORAGE_KEYS.requests) === null) {
        saveData(STORAGE_KEYS.requests, []);
    }

    if (localStorage.getItem(STORAGE_KEYS.connections) === null) {
        saveData(STORAGE_KEYS.connections, []);
    }

    console.log("SkillBridge data initialized successfully.");
}

// Student functions
function getUsers() {
    return getData(STORAGE_KEYS.users);
}

function saveUsers(users) {
    return saveData(STORAGE_KEYS.users, users);
}


function getUserById(id) {
    return getUsers().find(user => user.id === id);
}
function getUserByEmail(email) {
    return getUsers().find(
        user => user.email.toLowerCase() === email.toLowerCase()
    );
}

// Learning request functions
function getRequests() {
    return getData(STORAGE_KEYS.requests);
}

function saveRequests(requests) {
    return saveData(STORAGE_KEYS.requests, requests);
}

// Connection functions
function getConnections() {
    return getData(STORAGE_KEYS.connections);
}

function saveConnections(connections) {
    return saveData(STORAGE_KEYS.connections, connections);
}

// Current logged-in student
function getCurrentUser() {
    const userId = localStorage.getItem(STORAGE_KEYS.currentUser);

    return userId ? getUserById(userId) : null;
}

function setCurrentUser(userId) {
    localStorage.setItem(STORAGE_KEYS.currentUser, userId);
}

function logout() {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
}

// Initialize data immediately
initialize();

// Public functions available to other JavaScript files
return {
    getUsers,
    saveUsers,
    getUserById,
    getUserByEmail,
    getRequests,
    saveRequests,
    getConnections,
    saveConnections,
    getCurrentUser,
    setCurrentUser,
    logout
};
})();
