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

const addModal = document.getElementById("addTaskModal");
const deleteModal = document.getElementById("deleteTaskModal");

let deleteId = null;

// Save tasks
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Display tasks and update count
function renderTasks() {
    tasks.forEach(task => {
        let card = document.createElement("div");
       
        card.innerHTML = `` ;
    });
    
    saveTasks();
}


// Delete task
function deleteTask() {

    tasks = tasks.filter(task => task.id !== deleteId);

    deleteId = null;

    deleteModal.close();

    renderTasks();
}


document.querySelector("#deleteTaskModal .modal-footer .btn-danger").onclick = deleteTask;


document.querySelectorAll("#addTaskModal .btn-secondary, #addTaskModal .close, #deleteTaskModal .btn-secondary, #deleteTaskModal .btn-close").forEach(btn => {
    btn.onclick = () => btn.closest("dialog").close();
});


renderTasks();