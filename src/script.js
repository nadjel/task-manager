let database = JSON.parse(localStorage.getItem('cyber_tasks')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});

function addNewTask() {
    const titleInput = document.getElementById('taskTitle');
    const descInput = document.getElementById('taskDesc');

    const title = titleInput.value.trim();
    const desc = descInput.value.trim();

    if (title === "") {
        alert("يرجى إدخال عنوان المهمة أولاً لبرمجتها!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        desc: desc || "لا يوجد وصف إضافي لهذه المهمة.",
        completed: false
    };

    database.push(newTask);
    saveAndRefresh();

    titleInput.value = "";
    descInput.value = "";
}

function renderTasks() {
    const gridBody = document.getElementById('taskGridBody');
    const emptyMessage = document.getElementById('emptyMessage');
    
    gridBody.innerHTML = "";

    if (database.length === 0) {
        emptyMessage.style.display = "block";
        return;
    } else {
        emptyMessage.style.display = "none";
    }

    database.forEach(task => {
        const tr = document.createElement('tr');
        if (task.completed) tr.classList.add('completed');

        tr.innerHTML = `
            <td><div class="task-title">${task.title}</div></td>
            <td><div class="task-desc">${task.desc}</div></td>
            <td>
                <div class="actions">
                    <button class="btn-action btn-complete" onclick="toggleTask(${task.id})">
                        ${task.completed ? 'تنشيط' : 'إكمال'}
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">تصفية</button>
                </div>
            </td>
        `;
        gridBody.appendChild(tr);
    });
}

function toggleTask(id) {
    database = database.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRefresh();
}

function deleteTask(id) {
    database = database.filter(task => task.id !== id);
    saveAndRefresh();
}

function saveAndRefresh() {
    localStorage.setItem('cyber_tasks', JSON.stringify(database));
    renderTasks();
}