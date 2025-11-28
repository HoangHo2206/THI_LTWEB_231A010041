// MSSV của sinh viên (thay đổi theo MSSV thực tế)
const MSSV = "12345678";
const lastDigit = parseInt(MSSV.charAt(MSSV.length - 1));

// Lưu trữ tasks trong localStorage
const STORAGE_KEY = `tasks_${MSSV}`;

// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    setupEventListeners();
});

// Tải tasks từ localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.forEach(task => {
        addTaskToDOM(task);
    });
}

// Thiết lập event listeners
function setupEventListeners() {
    document.getElementById('add-task-form').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewTask();
    });
}

// Thêm task mới
function addNewTask() {
    const taskName = document.getElementById('task-name').value;
    const priority = document.getElementById('task-priority').value;
    
    if (!taskName || !priority) {
        alert('Vui lòng điền đầy đủ thông tin!');
        return;
    }
    
    const task = {
        id: Date.now(),
        name: taskName,
        priority: parseInt(priority)
    };
    
    addTaskToDOM(task);
    saveTask(task);
    
    // Reset form
    document.getElementById('add-task-form').reset();
}

// Thêm task vào DOM
function addTaskToDOM(task) {
    const quadrantId = `quadrant-${task.priority}`;
    const taskList = document.getElementById(quadrantId);
    
    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    taskItem.dataset.id = task.id;
    
    // Logic chống AI: Đổi màu chữ nếu độ dài > 10 ký tự
    let textColor = '';
    if (task.name.length > 10) {
        textColor = lastDigit % 2 === 0 ? 'red' : 'blue';
    }
    
    taskItem.innerHTML = `
        <span class="task-text" style="color: ${textColor}">${task.name}</span>
        <button class="delete-btn">Xóa</button>
    `;
    
    taskList.appendChild(taskItem);
    
    // Thêm sự kiện xóa
    taskItem.querySelector('.delete-btn').addEventListener('click', function() {
        deleteTask(task.id);
    });
}

// Lưu task vào localStorage
function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    tasks.push(task);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Xóa task
function deleteTask(taskId) {
    // Xóa khỏi DOM
    const taskElement = document.querySelector(`.task-item[data-id="${taskId}"]`);
    if (taskElement) {
        taskElement.remove();
    }
    
    // Xóa khỏi localStorage
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
}