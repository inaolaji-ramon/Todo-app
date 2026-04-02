document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const taskCounter = document.getElementById('task-counter');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Initialize app
    renderTodos();

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
        updateCounter();
    }

    function updateCounter() {
        const remaining = todos.filter(t => !t.completed).length;
        taskCounter.textContent = `${remaining} task${remaining !== 1 ? 's' : ''}`;
    }

    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach(todo => {
            const el = createTodoElement(todo);
            todoList.appendChild(el);
        });
        updateCounter();
    }

    function createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        const checkbox = document.createElement('div');
        checkbox.className = 'checkbox';
        checkbox.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        `;
        
        checkbox.addEventListener('click', () => toggleTodo(todo.id));

        const textDiv = document.createElement('div');
        textDiv.className = 'todo-text';
        textDiv.textContent = todo.text;
        textDiv.addEventListener('click', () => toggleTodo(todo.id));

        const devBtn = document.createElement('button');
        devBtn.className = 'delete-btn';
        devBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 6h18"></path>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        `;
        devBtn.addEventListener('click', () => deleteTodo(todo.id, li));

        li.appendChild(checkbox);
        li.appendChild(textDiv);
        li.appendChild(devBtn);

        return li;
    }

    function addTodo() {
        const text = todoInput.value.trim();
        if (!text) return;

        const newTodo = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };

        todos.unshift(newTodo); // Add to beginning
        saveTodos();

        const el = createTodoElement(newTodo);
        todoList.insertBefore(el, todoList.firstChild);
        
        todoInput.value = '';
        todoInput.focus();
    }

    function toggleTodo(id) {
        const todo = todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            saveTodos();
            
            // update DOM
            const li = document.querySelector(`li[data-id="${id}"]`);
            if (li) {
                if (todo.completed) {
                    li.classList.add('completed');
                } else {
                    li.classList.remove('completed');
                }
            }
        }
    }

    function deleteTodo(id, liElement) {
        // Remove from Array
        todos = todos.filter(t => t.id !== id);
        saveTodos();

        // Animate removal
        liElement.classList.add('fade-out');
        setTimeout(() => {
            liElement.remove();
        }, 300);
    }

    // Event Listeners
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
});
