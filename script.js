const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");

// Add a task
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if(taskText !== ""){
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${taskText}</span>
            <button>Delete</button>
        `;
        taskList.appendChild(li);
        taskInput.value = "";
    }
});

// Mark as completed or delete
taskList.addEventListener("click", (e) => {
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.classList.toggle("completed");
    }
    if(e.target.tagName === "BUTTON"){
        e.target.parentElement.remove();
    }
});

// Clear completed tasks
clearBtn.addEventListener("click", () => {
    const completedTasks = document.querySelectorAll("li.completed");
    completedTasks.forEach(task => task.remove());
});
