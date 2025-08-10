const todoForm = document.querySelector("#todoForm");
const todoList = document.querySelector(".todoList");
// update weekday and date
const dayEl = document.querySelector(".day");
const dateEl = document.querySelector(".date");
const now = new Date();
dayEl.textContent = now.toLocaleDateString("en-US", { weekday: "long" });
dateEl.textContent = now.toLocaleDateString("en-US", {
  day: "numeric",
  month: "long",
});
// main logic
const allFilterBtn = document.querySelector(".allBtn");
const activeFilterBtn = document.querySelector(".activeBtn");
const doneFilterBtn = document.querySelector(".doneBtn");
const formContainer = document.querySelector(".formContainer");
const openForm = document.querySelector(".openForm");
const cancelButton = document.querySelector(".cancelBtn");
let tasksList = JSON.parse(localStorage.getItem("tasksList")) || [];

renderTodoList(tasksList);

cancelButton.addEventListener("click", () => {
  formContainer.style.display = "none";
  openForm.style.display = "block";
});

openForm.addEventListener("click", () => {
  formContainer.style.display = "block";
  openForm.style.display = "none";
});

function formatDate(dateString) {
  const options = {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };
  const date = new Date(dateString);
  return date.toLocaleString("en-US", options);
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const descriptionInput = event.target["description"];
  const dateTimeInput = event.target["dateTime"];

  const newTodo = {
    id: Math.random(),
    description: descriptionInput.value,
    datetime: dateTimeInput.value,
    isCompleted: false,
  };
  tasksList.push(newTodo);

  localStorage.setItem("tasksList", JSON.stringify(tasksList));
  renderTodoList(tasksList);
  todoForm.reset();
});

// Sorting through filters in app

allFilterBtn.addEventListener("click", () => {
  renderTodoList(tasksList);
  allFilterBtn.classList.add("activatedBtn");
  doneFilterBtn.classList.remove("activatedBtn");
  activeFilterBtn.classList.remove("activatedBtn");
});

activeFilterBtn.addEventListener("click", () => {
  const filtredTasklist = tasksList.filter((task) => {
    activeFilterBtn.classList.add("activatedBtn");
    allFilterBtn.classList.remove("activatedBtn");
    doneFilterBtn.classList.remove("activatedBtn");
    return task.isCompleted !== true;
  });
  renderTodoList(filtredTasklist);
});

doneFilterBtn.addEventListener("click", () => {
  const filtredTasklist = tasksList.filter((task) => {
    doneFilterBtn.classList.add("activatedBtn");
    allFilterBtn.classList.remove("activatedBtn");
    activeFilterBtn.classList.remove("activatedBtn");
    return task.isCompleted == true;
  });
  renderTodoList(filtredTasklist);
});

// adding tasks - button create todo

function renderTodoList(tasks) {
  todoList.textContent = "";
  tasks.forEach((task) => {
    const taskContainer = document.createElement("li");
    const taskDescription = document.createElement("h2");
    const taskDateTime = document.createElement("p");
    const taskIsCompleted = document.createElement("input");
    const taskTextBox = document.createElement("div");

    taskIsCompleted.setAttribute("type", "checkbox");
    taskIsCompleted.checked = task.isCompleted;
    taskContainer.classList.add("taskItem");

    taskTextBox.className = "taskText";
    taskDateTime.className = "taskDate";
    taskDescription.className = "taskTitle";

    taskDescription.textContent = task.description;
    taskDateTime.textContent = formatDate(task.datetime);

    taskTextBox.append(taskDateTime, taskDescription);

    taskContainer.append(taskIsCompleted, taskTextBox);
    todoList.append(taskContainer);

    if (!task.isCompleted) {
      taskDescription.style.textDecoration = "none";
    } else {
      taskDescription.style.textDecoration = "line-through";
    }

    taskIsCompleted.addEventListener("change", () => {
      toggleTodo(task.id);
      if (!task.isCompleted) {
        taskDescription.style.textDecoration = "none";
        taskContainer.style.backgroundColor = "#f7f2fa";
        taskContainer.style.opacity = "1";
      } else {
        taskDescription.style.textDecoration = "line-through";
        taskContainer.style.backgroundColor = "f0eef1";
        taskContainer.style.opacity = "0.6";
      }
      localStorage.setItem("tasksList", JSON.stringify(tasksList));
    });
  });
}

function toggleTodo(todoId) {
  tasksList = tasksList.map((todo) => {
    if (todo.id === todoId) {
      todo.isCompleted = !todo.isCompleted;
    }
    console.log(tasksList);
    return todo;
  });
}
