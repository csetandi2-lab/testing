let taskinput = document.getElementById("taskinput");
let taskcontainer = document.getElementById("taskcontainer");
let tasks = [];
let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (taskinput.value.trim() == "") {
        return;
    }
    tasks.push({ taskname: taskinput.value, isCompleted: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskinput.value = "";
    displayTask();
})
function displayTask() {
    taskcontainer.innerHTML = "";
    tasks = JSON.parse(localStorage.getItem("tasks"))?JSON.parse(localStorage.getItem("tasks")):[];
    tasks.forEach(function (task, index) {
        taskcontainer.innerHTML = taskcontainer.innerHTML + `<div class="task">
                <p style="${task.isCompleted ? 'text-decoration: line-through' : ''}">${task.taskname}</p>
                <div class="whatToDo">
                    <input type="checkbox" onchange="toggleCompleted(${index})" ${task.isCompleted ? 'checked' : ''}>
                    <div>
                        <button onclick="editTask(${index})">Edit</button>
                        <button onclick="deleteTask(${index})">Delete</button>
                    </div>
                </div>
            </div>`;
    })
}

function deleteTask(index) {
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTask();
}
function editTask(index) {
    tasks[index].taskname = prompt("Enter the new taskname: ");
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTask();
}
function toggleCompleted(index) {
    tasks[index].isCompleted = !(tasks[index].isCompleted);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTask();
}
displayTask();