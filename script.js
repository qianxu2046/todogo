document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const motivationQuoteElement = document.getElementById('motivationQuote');

    const quotes = [
        """成功不是最终的，失败也不是致命的：最重要的是继续前进的勇气。""" - 温斯顿·丘吉尔",
        """你所能做的最好的事情就是激发人们心中的火焰。""" - 未知",
        """我们无法选择生命的长度，但我们可以选择生命的深度。""" - 未知",
        """每天都是新的开始。""",
        """坚持不懈是成功的关键。""",
        """今天，你比昨天更强大。""",
        """相信自己，你可以做到。""",
        """用行动定义自己。""",
        """小步快跑，持续改进。""",
        """专注当下，创造未来。"""
    ];

    function displayDailyQuote() {
        const today = new Date();
        const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
        const quoteIndex = dayOfYear % quotes.length;
        motivationQuoteElement.textContent = quotes[quoteIndex];
    }

    // Load tasks from Local Storage
    let tasks = [];
    try {
        tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    } catch (e) {
        console.error("Error parsing tasks from Local Storage: ", e);
        tasks = []; // Reset tasks if parsing fails
    }

    function saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        } catch (e) {
            console.error("Error saving tasks to Local Storage: ", e);
        }
    }

    function renderTasks() {
        try {
            taskList.innerHTML = ''; // Clear current list
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.dataset.index = index;
                li.classList.toggle('completed', task.completed);

                const taskText = document.createElement('span');
                taskText.classList.add('task-text');
                taskText.textContent = task.text;
                taskText.addEventListener('click', () => {
                    tasks[index].completed = !tasks[index].completed;
                    saveTasks();
                    renderTasks();
                });

                const deleteBtn = document.createElement('button');
                deleteBtn.classList.add('delete-btn');
                deleteBtn.textContent = '✖'; // Unicode cross for delete
                deleteBtn.addEventListener('click', () => {
                    tasks.splice(index, 1);
                    saveTasks();
                    renderTasks();
                });

                li.appendChild(taskText);
                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            });
        } catch (e) {
            console.error("Error rendering tasks: ", e);
        }
    }

    function addTask() {
        try {
            console.log("addTask function called.");
            const text = taskInput.value.trim();
            if (text !== '') {
                console.log("Task text is not empty: " + text);
                tasks.push({ text: text, completed: false });
                taskInput.value = ''; // Clear input
                saveTasks();
                renderTasks();
            } else {
                console.log("Task text is empty.");
            }
        } catch (e) {
            console.error("Error in addTask function: ", e);
        }
    }

    addTaskBtn.addEventListener('click', () => {
        console.log("Add Task button clicked.");
        addTask();
    });

    taskInput.addEventListener('keypress', (e) => {
        console.log("Key pressed: " + e.key);
        if (e.key === 'Enter') {
            console.log("Enter key pressed.");
            addTask();
        }
    });

    // Initial render
    renderTasks();
    // Display daily quote
    displayDailyQuote();

    console.log("Script loaded and event listeners attached.");
});
