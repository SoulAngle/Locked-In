import { getWeightChangeHexColor } from './weightColor.js';

const goalSelect = document.getElementById('goalSelect');
const weightDiffInput = document.getElementById('weightDiffInput');
const diffDisplay = document.getElementById('diffDisplay');
const statusText = document.getElementById('statusText');

function updateWeightUI() {
  const goal = goalSelect.value;
  const diff = parseFloat(weightDiffInput.value) || 0;
  const color = getWeightChangeHexColor(diff, goal);

  diffDisplay.textContent = (diff > 0 ? '+' : '') + diff.toFixed(1) + ' kg';
  diffDisplay.style.color = color;

  if (diff === 0 || goal === 'maintain') {
    statusText.textContent = 'ללא שינוי / תחזוקה';
  } else if (color === '#22c55e') {
    statusText.textContent = 'תואם למטרה';
  } else {
    statusText.textContent = 'נוגד את המטרה';
  }
}

goalSelect.addEventListener('change', updateWeightUI);
weightDiffInput.addEventListener('input', updateWeightUI);
updateWeightUI();

const DAYS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];

let tasks = [
  { id: 1, title: 'אימון', days: [0, 2, 4, 5] },
  { id: 2, title: '10,000 צעדים', days: [1, 3, 6] },
  { id: 3, title: 'חלבון', days: [0, 1, 2, 3, 4, 5, 6] },
  { id: 4, title: 'מים', days: [0, 1, 2, 3, 4, 5, 6] }
];

const taskListEl = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');

function renderTasks() {
  taskListEl.innerHTML = '';

  tasks.forEach(task => {
    const card = document.createElement('div');
    card.className = 'task-card';

    const header = document.createElement('div');
    header.className = 'task-header';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'task-input';
    input.value = task.title;
    input.placeholder = 'שם משימה...';
    input.addEventListener('input', (e) => {
      task.title = e.target.value;
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '×';
    delBtn.title = 'מחק משימה';
    delBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    header.appendChild(input);
    header.appendChild(delBtn);

    const daysRow = document.createElement('div');
    daysRow.className = 'days-row';

    DAYS.forEach((dayLabel, dayIndex) => {
      const btn = document.createElement('button');
      btn.className = 'day-btn' + (task.days.includes(dayIndex) ? ' active' : '');
      btn.textContent = dayLabel;
      btn.addEventListener('click', () => {
        if (task.days.includes(dayIndex)) {
          task.days = task.days.filter(d => d !== dayIndex);
        } else {
          task.days.push(dayIndex);
        }
        btn.classList.toggle('active');
      });
      daysRow.appendChild(btn);
    });

    card.appendChild(header);
    card.appendChild(daysRow);
    taskListEl.appendChild(card);
  });
}

addTaskBtn.addEventListener('click', () => {
  tasks.push({
    id: Date.now(),
    title: '',
    days: [0, 1, 2, 3, 4, 5, 6]
  });
  renderTasks();
});

renderTasks();
