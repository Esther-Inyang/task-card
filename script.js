console.log("Hello HNG!");

let task = {
  title: "Build the User Dashboard",
  description:
    "Current Task is to build the user dashboard for the HNG Task Management System before the due date. This includes designing the UI, implementing the frontend logic, and integrating with the backend APIs to fetch and display user data effectively.",
  priority: "High",
  status: "In Progress",
  dueDate: new Date(2026, 4, 29, 15, 30),
  tags: ["Frontend", "Backend", "Mobile"],
  completed: false,
};

const card = document.querySelector('[data-testid="test-todo-card"]');
const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descEl = document.querySelector('[data-testid="test-todo-description"]');
const priorityEl = document.querySelector('[data-testid="test-todo-priority"]');
const statusEl = document.querySelector('[data-testid="test-todo-status"]');
const dueDateEl = document.querySelector('[data-testid="test-todo-due-date"]');
const timeRemainingEl = document.querySelector(
  '[data-testid="test-todo-time-remaining"]',
);
const checkbox = document.querySelector(
  '[data-testid="test-todo-complete-toggle"]',
);
const tagsList = document.querySelector('[data-testid="test-todo-tags"]');
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector(
  '[data-testid="test-todo-delete-button"]',
);

function formatDueDate(date) {
  const options = { month: "short", day: "numeric", year: "numeric" };
  return date.toLocaleDateString(undefined, options);
}

function getTimeRemainingText(dueDate, isCompleted) {
  if (isCompleted) return "Task Completed";

  const now = new Date();
  const diffMs = dueDate - now;

  if (diffMs < 0) {
    const overdueHours = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60));
    if (overdueHours < 24) {
      return `Time Overdue by ${overdueHours} hour${overdueHours !== 1 ? "s" : ""}`;
    }
    const overdueDays = Math.floor(overdueHours / 24);
    return `Time Overdue by ${overdueDays} day${overdueDays !== 1 ? "s" : ""}`;
  } else {
    const daysLeft = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (daysLeft === 0) return "Due today";
    if (daysLeft === 1) return "Due tomorrow";
    return `Due in ${daysLeft} days`;
  }
}

function updateCard() {
  titleEl.textContent = task.title;
  descEl.textContent = task.description;

  priorityEl.textContent = `${task.priority} Priority`;

  statusEl.textContent = `${task.status}`;

  dueDateEl.textContent = `Due ${formatDueDate(task.dueDate)}`;

  const timeText = getTimeRemainingText(task.dueDate, task.completed);
  timeRemainingEl.textContent = timeText;

  if (!task.completed && task.dueDate < new Date()) {
    timeRemainingEl.classList.add("overdue");
  } else {
    timeRemainingEl.classList.remove("overdue");
  }

  checkbox.checked = task.completed;

  if (task.completed) {
    card.classList.add("completed");
    task.status = "Completed";
    statusEl.textContent = `Task Completed`;
  } else {
    card.classList.remove("completed");
    if (task.status !== "In Progress") {
      task.status = "In Progress";
    }
  }

  tagsList.innerHTML = "";
  task.tags.forEach((tag) => {
    const li = document.createElement("li");
    const tagName = tag.toLowerCase().replace(/\s+/g, "-");
    li.setAttribute("data-testid", `test-todo-tag-${tagName}`);
    li.textContent = tag;
    tagsList.appendChild(li);
  });
}

checkbox.addEventListener("change", (e) => {
  task.completed = e.target.checked;
  updateCard();
});

editBtn.addEventListener("click", () => {
  const newTitle = prompt("Edit title:", task.title);
  if (newTitle && newTitle.trim()) task.title = newTitle.trim();

  const newDesc = prompt("Edit description:", task.description);
  if (newDesc !== null) task.description = newDesc.trim() || task.description;

  const newPriority = prompt("Priority (High/Medium/Low):", task.priority);
  if (newPriority && ["High", "Medium", "Low"].includes(newPriority)) {
    task.priority = newPriority;
  }

  const currentDateStr = task.dueDate.toISOString().slice(0, 16);
  const newDateStr = prompt("Due date (YYYY-MM-DDTHH:MM):", currentDateStr);
  if (newDateStr) {
    const newDate = new Date(newDateStr);
    if (!isNaN(newDate.getTime())) {
      task.dueDate = newDate;
    }
  }

  const tagsStr = prompt("Tags (comma separated):", task.tags.join(", "));
  if (tagsStr) {
    task.tags = tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t);
  }

  updateCard();
});

deleteBtn.addEventListener("click", () => {
  if (confirm("Delete this task? This will reset to default.")) {
    task = {
      title: "Build the User Dashboard",
      description:
        "Current Task is to build the user dashboard for the HNG Task Management System before the due date. This includes designing the UI, implementing the frontend logic, and integrating with the backend APIs to fetch and display user data effectively.",
      priority: "High",
      status: "In Progress",
      dueDate: new Date(2026, 4, 29, 15, 30),
      tags: ["Frontend", "Backend", "Mobile"],
      completed: false,
    };
    updateCard();
  }
});

setInterval(() => {
  updateCard();
}, 30000);

updateCard();
