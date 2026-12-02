
const tasks = [
    { number: 1, title: "Task 1 – Add Your Topic", description: "Add your first internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 2, title: "Task 2 – Add Your Topic", description: "Add your second internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 3, title: "Task 3 – Add Your Topic", description: "Add your third internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 4, title: "Task 4 – Add Your Topic", description: "Add your fourth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 5, title: "Task 5 – Add Your Topic", description: "Add your fifth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 6, title: "Task 6 – Add Your Topic", description: "Add your sixth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 7, title: "Task 7 – Add Your Topic", description: "Add your seventh internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 8, title: "Task 8 – Add Your Topic", description: "Add your eighth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 9, title: "Task 9 – Add Your Topic", description: "Add your ninth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 10, title: "Task 10 – Add Your Topic", description: "Add your tenth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 11, title: "Task 11 – Add Your Topic", description: "Add your eleventh internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 12, title: "Task 12 – Add Your Topic", description: "Add your twelfth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 13, title: "Task 13 – Add Your Topic", description: "Add your thirteenth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 14, title: "Task 14 – Add Your Topic", description: "Add your fourteenth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 15, title: "Task 15 – Add Your Topic", description: "Add your fifteenth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 16, title: "Task 16 – Add Your Topic", description: "Add your sixteenth internship task description and learning details.", tech: "HTML, CSS, JavaScript" },
    { number: 17, title: "Personal Portfolio Website", description: "Create a personal portfolio to display your introduction, skills, projects and contact details.", tech: "HTML, CSS, JavaScript", link: "https://shahhinal1510.github.io/hinal-portfolio/" },
    { number: 18, title: "Mobile Responsive Navbar", description: "Create a responsive navigation bar with a hamburger menu for mobile screens.", tech: "HTML, CSS, JavaScript", link: "https://shahhinal1510.github.io/hinal-portfolio/" },
    { number: 19, title: "Landing Page", description: "Create an attractive landing page for HiTea Café with a hero section, about section and menu.", tech: "HTML, CSS" },
    { number: 20, title: "JavaScript Calculator", description: "Build a calculator that performs mathematical operations with an interactive interface.", tech: "HTML, CSS, JavaScript" },
    { number: 21, title: "To-Do List Web App", description: "Create a task manager to add, edit, complete and delete tasks using Local Storage.", tech: "HTML, CSS, JavaScript" },
    { number: 22, title: "Weather App Using API", description: "Display temperature, weather conditions, humidity and wind speed using OpenWeatherMap API.", tech: "HTML, CSS, JavaScript, API", link: "https://openweathermap.org/api" },
    { number: 23, title: "Responsive Login & Signup Page", description: "Create separate responsive login and signup pages with form validation and Local Storage.", tech: "HTML, CSS, JavaScript", link: "https://www.w3schools.com/howto/howto_css_login_form.asp" }
];

const taskGrid = document.getElementById("taskGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

function displayTasks(taskArray) {
    taskGrid.innerHTML = "";

    if (taskArray.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    taskArray.forEach(function(task) {
        const card = document.createElement("div");
        card.className = "task-card";

        const number = document.createElement("span");
        number.className = "task-number";
        number.textContent = "TASK " + String(task.number).padStart(2, "0");

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const tech = document.createElement("div");
        tech.className = "task-tech";
        tech.textContent = task.tech;

        card.appendChild(number);
        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(tech);

        if (task.link) {
            const link = document.createElement("a");
            link.className = "task-link";
            link.href = task.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View Reference / Project";
            card.appendChild(link);
        }

        taskGrid.appendChild(card);
    });
}

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(function(task) {
        return (
            task.title.toLowerCase().includes(searchText) ||
            task.description.toLowerCase().includes(searchText) ||
            task.tech.toLowerCase().includes(searchText)
        );
    });

    displayTasks(filteredTasks);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

displayTasks(tasks);
