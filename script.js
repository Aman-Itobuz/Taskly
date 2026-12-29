const STORAGE_KEY = "taskly-to-do-aman";

const initialTasks = [
    { id: 1, title: "Write the homepage copy", description: "Draft the hero text and three feature blurbs.", priority: "High", due: "2026-12-22", status: "todo" },
    { id: 2, title: "Pick a colour palette", description: "Choose 1 brand colour and 2 neutrals.", priority: "Medium", due: "2026-12-23", status: "todo" },
    { id: 3, title: "Collect logo files", description: "Ask the client for SVG and PNG versions.", priority: "Low", due: "2026-12-26", status: "todo" },
    { id: 4, title: "Build the navbar", description: "Brand, three links and a button.", priority: "High", due: "2026-12-20", status: "inprogress" },
    { id: 5, title: "Design the pricing cards", description: "Three plans side by side.", priority: "Medium", due: "2026-12-21", status: "inprogress" },
    { id: 6, title: "Set up the project folder", description: "index.html, css and assets.", priority: "Low", due: "2026-12-17", status: "done" },
    { id: 7, title: "Add Bootstrap from the CDN", description: "CSS link in the head.", priority: "Low", due: "2026-12-17", status: "done" },
    { id: 8, title: "Sketch the page on paper", description: "One wireframe for desktop.", priority: "Medium", due: "2026-12-16", status: "done" }
];

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialTasks;

let deleteId = null;
let deletecard = null ;

// save tasks
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// display tasks and update it -- here

function renderTasks() {
    document.querySelectorAll(".task-card").forEach(card => {
        const title = card.querySelector(".task-title").textContent.trim();
        const task = tasks.find(item => item.title === title);

        if (!task) {
            card.remove();
            return;
        }

        card.querySelector(".btn-outline-danger").onclick = () => {
            deleteId = task.id;
            deletecard = card;
        };
    });
}


// delete task
function deleteTask() {
    if(deleteId === null) return ;
    tasks = tasks.filter(task => task.id !== deleteId);

    if(deletecard) deletecard.remove() ;
    deleteId = null ;
    deletecard = null ;
    
    saveTasks();
}

document.querySelector(".btn-danger").onclick = deleteTask;
renderTasks();