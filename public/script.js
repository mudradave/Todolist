async function loadTasks() {

    const response = await fetch("/tasks");

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="task-text">${task.text}</span>

            <div class="btn-group">
                <button class="edit" onclick="editTask(${task.id})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

async function addTask() {

    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: input.value
        })
    });

    input.value = "";

    loadTasks();
}

async function deleteTask(id) {

    await fetch(`/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}

async function editTask(id) {

    const newText = prompt("Edit your task:");

    if (!newText || newText.trim() === "") return;

    await fetch(`/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: newText
        })
    });

    loadTasks();
}

loadTasks();