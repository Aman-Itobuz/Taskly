const STORAGE_KEY = "taskly-to-do-aman" ;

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

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialTasks ;
let deleteId = null ;
let editId = null ;

const deleteModal = document.querySelector("#deleteTaskModal") ;
const addModal = document.querySelector("#addTaskModal") ;
const editModal = document.querySelector("#editTaskModal") ; 
const taskForm = addModal.querySelector("form") ;


// save tasks
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)) ;
}

// give a complete bana banaya card
function createTaskCard(task) {
    const card = document.createElement("div") ;
    const priorityClass = { High: "danger", Medium: "warning", Low: "success" }[task.priority] ;
    const isDone = task.status === "done" ;

    card.className = `task-card mb-3${isDone ? " task-done" : ""}` ;
    card.dataset.taskId = task.id ;

    card.innerHTML = `
        <div class="task-body${isDone ? " task-opacity" : ""}">
            <div class="d-flex justify-content-between align-items-start mb-1">
                <h3 class="task-title${isDone ? " middle-line" : ""}"></h3>
                <span class="badge badge-${priorityClass}"></span>
            </div>
            <p class="task-desc text-muted mb-0"></p>
        </div>
        <div class="task-footer${isDone ? " task-opacity" : ""} d-flex justify-content-between align-items-center">
            <span></span>
                <button type="button" class="btn btn-outline-secondary btn-sm" data-bs-toggle="dialog" data-bs-target="#editTaskModal">Edit</button>
      <button type="button" class="btn btn-outline-danger btn-sm" data-bs-toggle="dialog" data-bs-target="#deleteTaskModal">Delete</button>
        </div>`;

    card.querySelector(".task-title").textContent = task.title ;
    card.querySelector(".badge").textContent = task.priority ;
    card.querySelector(".task-desc").textContent = task.description ;
    card.querySelector(".task-footer span").textContent = task.due ? `Due ${task.due}` : "No due date" ;

    return card ;
}


function openEditModal(task) {
  editId = task.id;
  editModal.querySelector("#sizesInputDefault").value = task.title ;
  editModal.querySelector("#sizesTextareaDefault").value = task.description ;
  editModal.querySelector("#taskListSelect").value = task.status ;
  editModal.querySelector("#taskDueDate").value = task.due || "" ;
  editModal.querySelector("#remindCheckbox").checked = Boolean(task.reminder) ;

  editModal.querySelectorAll('input[name="priority"]').forEach(radio => {
    const isMatch = radio.id === `priority${task.priority}` ;
    radio.checked = isMatch ;
    radio.closest("label").classList.toggle("active", isMatch);
  });

  if (!editModal.open) {
    editModal.showModal() ;
  }
}


// save edited task
function saveEditedTask() {
  const title = editModal.querySelector("#sizesInputDefault").value.trim() ;
  if (title === "") {
    alert("Please enter title!");
    return ;
  }

  const task = tasks.find(item => item.id === editId);
  if (!task) {
    return ;
  }

  task.title = title ;
  task.description = editModal.querySelector("#sizesTextareaDefault").value ;
  task.priority = editModal.querySelector('input[name="priority"]:checked').id.replace("priority", "") ;
  task.due = editModal.querySelector("#taskDueDate").value ;
  task.status = editModal.querySelector("#taskListSelect").value ;
  task.reminder = editModal.querySelector("#remindCheckbox").checked ;

  const existingCard = document.querySelector(`.task-card[data-task-id="${task.id}"]`) ;
  if (existingCard) {
    existingCard.remove() ;
  }

  editId = null ;
  saveTasks() ;
  editModal.close() ;
  renderTasks() ;

}



// display tasks and update it -- here
function renderTasks() {
    document.querySelectorAll(".task-card").forEach(card => {
        const task = tasks.find(item => String(item.id) === card.dataset.taskId);

        if (!task) {
            card.remove() ;
            return ;
        }
    });

    tasks.forEach(task => {
        const existingCard = document.querySelector(`.task-card[data-task-id="${task.id}"]`) ;

        if (!existingCard) {
            const column = document.querySelector(`[data-task-list="${task.status}"]`);
            column.append(createTaskCard(task)) ;
        }
    });

    document.querySelectorAll(".task-card").forEach(card => {
        const task = tasks.find(item => String(item.id) === card.dataset.taskId);

        card.querySelector(".btn-outline-secondary").onclick = () => {
            openEditModal(task);
        };
        card.querySelector(".btn-outline-danger").onclick = () => {
            deleteId = task.id ;
            deleteModal.showModal() ;
        };
    });


    const counts = { todo: 0, inprogress: 0, done: 0 };

    tasks.forEach(task => {
    counts[task.status]++ ;
    });

   ["todo", "inprogress", "done"].forEach((status, index) => {
       const count = counts[status] ;
       document.querySelector(`[data-task-list="${status}"] .badge`).textContent = count ;
       document.querySelectorAll(".stat-number")[index].textContent = count ;
    });
    
    document.querySelector("main header p").textContent = `${tasks.length} tasks across 3 lists` ;
}


// add task -- here
function addTask() {

    const title = document.querySelector("#sizesInputDefault").value.trim() ;
    if (title === "") {
        alert("Please enter title!") ;
        return ;
    }

    const task = {
        id: Date.now(),
        title: title,
        description: document.querySelector("#sizesTextareaDefault").value,
        priority: document.querySelector('input[name="priority"]:checked').id.replace("priority", ""),
        due: document.querySelector("#taskDueDate").value,
        status: document.querySelector("#taskListSelect").value,
        reminder: document.querySelector("#remindCheckbox").checked
    } ;

    tasks.push(task) ;

    saveTasks() ;
    taskForm.reset() ;
    addModal.close() ;
    renderTasks() ;
}

addModal.querySelector(".modal-footer .btn-primary").onclick = addTask ;
editModal.querySelector(".modal-footer .btn-primary").onclick = saveEditedTask ;

// delete task - here
deleteModal.querySelector(".btn-danger").onclick = () => {
    tasks = tasks.filter(task => task.id !== deleteId);
    deleteId = null;

    saveTasks() ;
    renderTasks() ;
    deleteModal.close() ;
};

renderTasks() ;