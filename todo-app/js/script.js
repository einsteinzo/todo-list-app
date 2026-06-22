// ===============================
// Select HTML Elements
// ===============================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

// ===============================
// Application Data
// ===============================

// Load tasks from localStorage.
// If there are no saved tasks, start with an empty array.

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Current filter:
// all
// active
// completed

let currentFilter = "all";

// ===============================
// Save Tasks
// ===============================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// ===============================
// Display Tasks
// ===============================

function renderTasks() {

    // Remove old tasks
    taskList.innerHTML = "";

    // Filter tasks

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {

            return !task.completed;

        }

        if (currentFilter === "completed") {

            return task.completed;

        }

        return true;

    });

    // Create each task

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.innerHTML = `

            <input
                type="checkbox"
                class="task-checkbox"
                data-index="${index}"
                ${task.completed ? "checked" : ""}
            >

            <span class="task-text">
                ${task.text}
            </span>

            <div class="task-buttons">

                <button
                    class="edit-btn"
                    data-index="${index}">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    data-index="${index}">
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}

// ===============================
// First Load
// ===============================

renderTasks();

// ===============================
// Add New Task
// ===============================

function addTask() {

    const text = taskInput.value.trim();

    // Don't allow empty tasks
    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    // Create a new task object
    const task = {

        text: text,

        completed: false

    };

    // Add task to array
    tasks.push(task);

    // Save to localStorage
    saveTasks();

    // Refresh task list
    renderTasks();

    // Clear input box
    taskInput.value = "";

}

// ===============================
// Delete Task
// ===============================

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}

// ===============================
// Edit Task
// ===============================

function editTask(index) {

    const newText = prompt("Edit Task", tasks[index].text);

    if (newText === null) {

        return;

    }

    if (newText.trim() === "") {

        alert("Task cannot be empty.");

        return;

    }

    tasks[index].text = newText.trim();

    saveTasks();

    renderTasks();

}

// ===============================
// Toggle Completed
// ===============================

function toggleCompleted(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();

    renderTasks();

}

// ===============================
// Add Button Click
// ===============================

addTaskBtn.addEventListener("click", addTask);

// ===============================
// Press Enter to Add Task
// ===============================

taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});

// ===============================
// Event Delegation
// ===============================

taskList.addEventListener("click", function(event) {

    const index = event.target.dataset.index;

    // Delete Button
    if (event.target.classList.contains("delete-btn")) {

        deleteTask(index);

    }

    // Edit Button
    if (event.target.classList.contains("edit-btn")) {

        editTask(index);

    }

});

// ===============================
// Checkbox Event
// ===============================

taskList.addEventListener("change", function(event) {

    const index = event.target.dataset.index;

    if (event.target.classList.contains("task-checkbox")) {

        toggleCompleted(index);

    }

});

// ===============================
// Filter Buttons
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Highlight selected button

        this.classList.add("active");

        // Change filter

        currentFilter = this.dataset.filter;

        // Refresh tasks

        renderTasks();

    });

});