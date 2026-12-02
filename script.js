
const tasks = [
    {
        title: "Introduction to Web Development (HTML/CSS/JS overview)",
        resource: "https://www.w3schools.com/whatis/",
        video: "https://youtu.be/3JluqTojuME"
    },
    {
        title: "HTML Basics: Tags, Attributes, Headings, Paragraphs",
        resource: "https://www.w3schools.com/html/html_basic.asp",
        video: "https://youtu.be/pQN-pnXPaVg"
    },
    {
        title: "Links, Images, Lists, Tables",
        resource: "https://www.w3schools.com/html/",
        video: "https://youtu.be/kUMe1FH4CHE"
    },
    {
        title: "HTML Forms & Input Types",
        resource: "https://www.w3schools.com/html/html_forms.asp",
        video: "https://youtu.be/fNcJuPIZ2WE"
    },
    {
        title: "CSS Basics: Selectors, Colors, Fonts",
        resource: "https://www.w3schools.com/css/css_intro.asp",
        video: "https://youtu.be/OXGznpKZ_sA"
    },
    {
        title: "CSS Box Model, Margin, Padding, Border",
        resource: "https://www.w3schools.com/css/css_boxmodel.asp",
        video: "https://youtu.be/rIO5326FgPE"
    },
    {
        title: "Flexbox Fundamentals",
        resource: "https://www.w3schools.com/css/css3_flexbox.asp",
        video: "https://youtu.be/fYq5PXgSsbE"
    },
    {
        title: "Responsive Design + Media Queries",
        resource: "https://www.w3schools.com/css/css_rwd_intro.asp",
        video: "https://youtu.be/srvUrASNj0s"
    },
    {
        title: "CSS Grid Layout",
        resource: "https://www.w3schools.com/css/css_grid.asp",
        video: "https://youtu.be/0xMQfnTU6oo"
    },
    {
        title: "JavaScript Basics: Variables, Operators",
        resource: "https://www.w3schools.com/js/js_intro.asp",
        video: "https://youtu.be/W6NZfCO5SIk"
    },
    {
        title: "JS Conditions and Loops",
        resource: "https://www.w3schools.com/js/js_if_else.asp",
        video: "https://youtu.be/8dWL3wF_OMw"
    },
    {
        title: "Functions in JavaScript",
        resource: "https://www.w3schools.com/js/js_functions.asp",
        video: "https://youtu.be/uxb5cF1rU9c"
    },
    {
        title: "DOM Manipulation",
        resource: "https://www.w3schools.com/js/js_htmldom.asp",
        video: "https://youtu.be/0ik6X4DJKCc"
    },
    {
        title: "JavaScript Events",
        resource: "https://www.w3schools.com/js/js_events.asp",
        video: "https://youtu.be/Yi3j0qY79Kg"
    },
    {
        title: "Form Validation Using JavaScript",
        resource: "https://www.w3schools.com/js/js_validation.asp",
        video: "https://youtu.be/In0nB0ABaUk"
    },
    {
        title: "LocalStorage / SessionStorage",
        resource: "https://www.w3schools.com/js/js_api_web_storage.asp",
        video: "https://youtu.be/fYTTUBa-lPc"
    },
    {
        title: "Basic Portfolio Website (HTML + CSS)",
        resource: "https://www.freecodecamp.org/news/build-portfolio-website-html-css/",
        video: "https://youtu.be/ldwlOzRvYOU"
    },
    {
        title: "Mobile-Responsive Navbar",
        resource: "https://www.w3schools.com/howto/howto_js_topnav_responsive.asp",
        video: "https://youtu.be/At4B7A4GOPg"
    },
    {
        title: "Build a Landing Page",
        resource: "https://www.freecodecamp.org/news/html-css-tutorial-build-a-landing-page/",
        video: "https://youtu.be/We2Kv1Hf5n8"
    },
    {
        title: "JavaScript Mini Project: Calculator",
        resource: "https://www.geeksforgeeks.org/javascriptprojects/",
        video: "https://youtu.be/j59qQ7YWLxw"
    },
    {
        title: "To-Do List Web App",
        resource: "https://www.geeksforgeeks.org/simpletodo-list-using-html-css-and-js/",
        video: "https://youtu.be/2wCpkOk2uCg"
    },
    {
        title: "Weather App Using API",
        resource: "https://openweathermap.org/api",
        video: "https://youtu.be/WZNG8UomjSI"
    },
    {
        title: "Responsive Login/Signup Page",
        resource: "https://www.w3schools.com/howto/howto_css_login_form.asp",
        video: "https://youtu.be/3xlwsGnd6Yk"
    },
    {
        title: "Host Website on Netlify / GitHub Pages",
        resource: "https://docs.github.com/en/pages",
        video: "https://youtu.be/QyFcl_Fba-k"
    }
];

const taskContainer = document.getElementById("taskContainer");
const searchInput = document.getElementById("searchInput");
const taskCount = document.getElementById("taskCount");

function displayTasks(taskList) {
    taskContainer.innerHTML = "";

    taskCount.textContent = `Showing ${taskList.length} of ${tasks.length} tasks`;

    if (taskList.length === 0) {
        taskContainer.innerHTML = '<p class="no-results">No tasks found. Try another search.</p>';
        return;
    }

    taskList.forEach((task) => {
        const card = document.createElement("div");
        card.className = "task-card";

        const number = tasks.indexOf(task) + 1;

        card.innerHTML = `
            <span class="task-number">TASK ${number}</span>
            <h3>${task.title}</h3>
            <div class="task-links">
                <a href="${task.resource}" target="_blank" rel="noopener noreferrer" class="resource-link">Learning Resource ↗</a>
                <a href="${task.video}" target="_blank" rel="noopener noreferrer" class="video-link">Watch Video ▶</a>
            </div>
        `;

        taskContainer.appendChild(card);
    });
}

searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredTasks = tasks.filter((task, index) => {
        return task.title.toLowerCase().includes(searchText) ||
            String(index + 1).includes(searchText);
    });

    displayTasks(filteredTasks);
});

displayTasks(tasks);
