const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

console.log("Task Manager Initialized");

addButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

   deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // THIS IS THE KEY
    taskList.removeChild(li);
    console.log("Task deleted");
});


    li.addEventListener("click", function () {
        li.classList.toggle("completed");
        console.log("Task toggled");
    });


    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
});
