const STORAGE_KEY = "taskly-to-do-aman";

function getCurrTime(){
    return new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString();
}

const initialTasks = [
    { id: getCurrTime(), title: "Write the homepage copy", description: "Draft the hero text and three feature blurbs.", priority: "High", due: "2026-12-22", status: "todo" },
    { id: getCurrTime(), title: "Pick a colour palette", description: "Choose 1 brand colour and 2 neutrals.", priority: "Medium", due: "2026-12-23", status: "todo" },
    { id: getCurrTime(), title: "Collect logo files", description: "Ask the client for SVG and PNG versions.", priority: "Low", due: "2026-12-26", status: "todo" },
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

// add task -- here
// let createTasks = () => {
//   tasks.innerHTML = "";
//   data.map((x, y) => {
//     return (tasks.innerHTML += `
//         <div class="task-card mb-3">
//           <div class="task-body">
//             <div class="d-flex  justify-content-between align-items-start mb-1">
//               <h3 class="task-title">${x.title}</h3>
//               <span class="badge badge-danger">${x.priority}</span>
//             </div>
            
//             <p class="task-desc text-muted mb-0">${x.description}</p>
//           </div>
//           <div class="task-footer d-flex justify-content-between align-items-center">
//             <span>${x.due}</span>
//             <button type="button" class="btn btn-outline-danger btn-sm" data-bs-toggle="dialog" data-bs-target="#deleteTaskModal">Delete</button>
//           </div>
//         </div>
//     `);
//   });

// };


// delete task
function deleteTask() {
    if(deleteId === null) return ;
    tasks = tasks.filter(task => task.id !== deleteId);
    //json save - local storage - saveTask()
    //renderTasks()

    if(deletecard) deletecard.remove() ;
    deleteId = null ;
    deletecard = null ;
    
    saveTasks();
}

document.querySelector(".btn-danger").onclick = deleteTask;
renderTasks();