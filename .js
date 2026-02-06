
let tasks = [];

function addTask(inputId, listId) {
  const input = document.getElementById(inputId);
  const value = input.value.trim();

  if (value === "") return alert("Task cannot be empty!");
  if (!/^[A-Za-z\s]+$/.test(value)) return alert("Task must contain letters only!");

  tasks.push({ text: value, completed: false });
  renderTasks(listId);
  input.value = "";
}


function renderTasks(listId) {
  const ul = document.getElementById(listId);
  ul.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = !task.completed;
      renderTasks(listId);
    });

    
    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks(listId);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}
const taskInput = document.getElementById("taskInput");
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask('taskInput', 'taskList'); 
  }
});
