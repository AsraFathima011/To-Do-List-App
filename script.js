let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const progressFill = document.getElementById('progressFill');
const dateLabel = document.getElementById('dateLabel');
const progressText = document.getElementById('progressText');

// Date
function updateDate() {
  const days = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
  dateLabel.textContent = days[new Date().getDay()];
}

// Save
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Progress
function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;

  progressFill.style.width = total === 0 ? '0%' : `${(completed / total) * 100}%`;

  if (total === 0) {
    progressText.textContent = 'What matters most right now';
  } else {
    progressText.textContent = `Today’s progress: ${completed} of ${total} completed`;
  }
}

// Count
function updateTaskCount() {
  const total = tasks.length;
  const active = tasks.filter(t => !t.completed).length;
  taskCount.textContent = total === 0 ? '0' : `${active}/${total}`;
}

// Render
function renderTasks() {
  if (tasks.length === 0) {
    taskList.innerHTML = `
      <li class="empty-state">
        <div class="empty-state-line"></div>
        <p>No tasks yet</p>
        <p>Add your first task to start focusing</p>
      </li>
    `;
  } else {
    taskList.innerHTML = tasks.map((task, index) => `
      <li class="task-item ${task.completed ? 'completed' : ''}">
        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="delete-btn" onclick="deleteTask(${index})">×</button>
      </li>
    `).join('');
  }

  updateTaskCount();
  updateProgress();
}

// Utils
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Actions
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Events
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => e.key === 'Enter' && addTask());

updateDate();
renderTasks();
