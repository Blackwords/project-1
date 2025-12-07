// Отримуємо посилання на елементи DOM
const taskInput = document.getElementById(`taskInput`); // Поле вводу
const addTaskBtn = document.getElementById(`addTaskBtn`); //Кнопка додати
const taskList = document.getElementById(`taskList`); // Список UL
const dateInput = document.getElementById(`dateInput`); // Поле дати

// =================================================
// LOCAL STORAGE ЛОГІКА
// =================================================

function saveTasks() {
    // Зберігаємо весь вміст списку у Local Storage
    localStorage.setItem('tasks', taskList.innerHTML);
}

// =================================================
// ФУНКЦІЯ СТВОРЕННЯ ЕЛЕМЕНТА
// =================================================

/**
 * Створює новий елемент списку (завдання)
 * @param {string} taskText - Текст завдання
 * @param {string} dueDate - Дата виконання завдання
 */
function createTaskElement(taskText, dueDate) {
    // Створюємо елемент списку <li>
    const listItem = document.createElement(`li`);
    listItem.classList.add(`task-item`);
    
    // Створюємо контейнер для тексту та дати
    const taskContent = document.createElement('div');
    taskContent.classList.add('task-content');

    // 1. Текст завдання
    const taskTextSpan = document.createElement(`span`);
    taskTextSpan.textContent = taskText;
    taskTextSpan.classList.add('task-text'); // Додаємо клас, щоб відрізнити від span з датою

    // 2. Дата виконання
    if (dueDate) {
        const dateDisplay = document.createElement('span');
        const formattedDate = new Date(dueDate).toLocaleDateString('uk-UA');
        dateDisplay.textContent = ` (до: ${formattedDate})`;
        dateDisplay.classList.add('due-date');
        
        taskContent.appendChild(dateDisplay); 
    }
    
    // Логіка позначення як виконане
    taskTextSpan.addEventListener(`click`, ()=> {
        listItem.classList.toggle(`completed`);
        saveTasks();
    });

    // 3. Створюємо кнопку "Видалити" (ВІДНОВЛЕНИЙ КОД)
    const deleteBtn = document.createElement(`button`);
    deleteBtn.textContent = `✖` // Використовуємо '✖' для кращого вигляду
    deleteBtn.classList.add(`delete-btn`);

    // 4. Логіка видалення завдання
    deleteBtn.addEventListener(`click`, () => {
        taskList.removeChild(listItem);
        saveTasks(); // Збереження після видалення
    });
    
    // Збираємо елементи
    taskContent.prepend(taskTextSpan); // Додаємо текст на початок контейнера
    listItem.appendChild(taskContent); // Додаємо контейнер тексту і дати до <li>
    listItem.appendChild(deleteBtn); // Додаємо кнопку видалення
    
    // Додаємо новий елемент у головний список ul
    taskList.appendChild(listItem);
    saveTasks(); // Збереження після додавання
}

// =================================================
// ОБРОБНИКИ ПОДІЙ (ДОДАВАННЯ)
// =================================================

function handleAddTask() { // ✅ ВИПРАВЛЕНО РЕГІСТР: 'Task'
    const text = taskInput.value.trim();
    const date = dateInput.value;

    if (text !== "") {
        createTaskElement(text, date); 
        taskInput.value = ""; 
        dateInput.value = ""; 
        taskInput.focus(); 
    } else {
        alert("Будь ласка, введіть текст завдання!");
    }
}
 
// Прив'язка до кнопки
addTaskBtn.addEventListener(`click`, handleAddTask);

// Прив'язка до клавіші Enter у полі вводу
taskInput.addEventListener(`keypress`, (event) =>{
    if (event.key ===`Enter`){
        event.preventDefault();
        handleAddTask(); // ✅ ВИПРАВЛЕНО РЕГІСТР: 'Task'
    }
});

// =================================================
// ФУНКЦІЯ ЗАВАНТАЖЕННЯ ДАНИХ З LOCAL STORAGE
// =================================================

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    
    if (savedTasks) {
        taskList.innerHTML = savedTasks;
        addEventListenersToLoadedTasks();
    }
}

// Функція для перепризначення обробників подій
function addEventListenersToLoadedTasks() {
    // Перепризначення логіки видалення
    document.querySelectorAll('.delete-btn').forEach(deleteBtn => {
        deleteBtn.onclick = function() {
            deleteBtn.parentNode.remove();
            saveTasks();
        };
    });

    // Перепризначення логіки закреслення (тепер шукаємо всередині .task-content)
    document.querySelectorAll('.task-item .task-text').forEach(taskTextSpan => {
        taskTextSpan.onclick = function() {
            taskTextSpan.closest('.task-item').classList.toggle('completed'); // Використовуємо closest, щоб знайти батьківський li
            saveTasks();
        };
    });
}

// Запускаємо завантаження даних
loadTasks();