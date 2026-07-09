// Get elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks(filteredTasks = tasks) {

    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = "<li class='empty'>No tasks found.</li>";
        return;
}

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="complete-btn" onclick="toggleTask(${index})">
                    ✔
                </button>

                <button class="edit-btn" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

// Add Task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

});

// Press Enter to Add
taskInput.addEventListener("keydown", function(e){

    if(e.key === "Enter"){
        addBtn.click();
    }

});

// Delete Task
function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

    }

}

// Edit Task
function editTask(index){

    const updatedTask = prompt("Edit Task:", tasks[index].text);

    if(updatedTask !== null && updatedTask.trim() !== ""){

        tasks[index].text = updatedTask.trim();

        saveTasks();

    }

}

// Mark Complete
function toggleTask(index){

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

}

// Search Tasks
searchInput.addEventListener("keyup", function(){

    const keyword = this.value.toLowerCase();

    const filtered = tasks.filter(task =>
        task.text.toLowerCase().includes(keyword)
    );

    displayTasks(filtered);

});

// Save & Refresh
function saveTasks(){

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

}

// Initial Display
displayTasks();
