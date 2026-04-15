document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const showAllBtn = document.getElementById('show-all');
    const showActiveBtn = document.getElementById('show-active');
    const showCompletedBtn = document.getElementById('show-completed');
    const todoCountSpan = document.getElementById('todo-count');
    const clearCompletedBtn = document.getElementById('clear-completed');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let filter = 'all'; // all, active, completed

    // ローカルストレージからデータをロード
    function loadTodos() {
        todos = JSON.parse(localStorage.getItem('todos')) || [];
        renderTodos();
        updateCount();
    }

    // ローカルストレージにデータを保存
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // TODOアイテムをレンダリング
    function renderTodos() {
        // フィルタリング
        const filteredTodos = todos.filter(todo => {
            if (filter === 'all') return true;
            if (filter === 'active') return !todo.completed;
            if (filter === 'completed') return todo.completed;
        });

        // リストをクリア
        todoList.innerHTML = '';

        // 各TODOアイテムをレンダリング
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                <span class="todo-text">${todo.text}</span>
                <button class="todo-delete">削除</button>
            `;
            todoList.appendChild(li);
        });

        // イベントリスナーを追加
        attachTodoEvents();
    }

    // TODOアイテムのイベントリスナーを追加
    function attachTodoEvents() {
        document.querySelectorAll('.todo-checkbox').forEach((checkbox, index) => {
            checkbox.addEventListener('change', () => {
                const todoIndex = todos.findIndex(t => t.text === checkbox.parentElement.querySelector('.todo-text').textContent);
                if (todoIndex !== -1) {
                    todos[todoIndex].completed = checkbox.checked;
                    saveTodos();
                    renderTodos();
                }
            });
        });

        document.querySelectorAll('.todo-delete').forEach((button, index) => {
            button.addEventListener('click', () => {
                const todoText = button.parentElement.querySelector('.todo-text').textContent;
                todos = todos.filter(todo => todo.text !== todoText);
                saveTodos();
                renderTodos();
            });
        });
    }

    // 未完了のタスク数を更新
    function updateCount() {
        const activeCount = todos.filter(todo => !todo.completed).length;
        todoCountSpan.textContent = `${activeCount}件のタスク`;
    }

    // イベントリスナー
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = todoInput.value.trim();
        if (text) {
            todos.push({
                id: Date.now(),
                text,
                completed: false
            });
            todoInput.value = '';
            saveTodos();
            renderTodos();
        }
    });

    showAllBtn.addEventListener('click', () => {
        filter = 'all';
        setActiveFilter(showAllBtn);
        renderTodos();
    });

    showActiveBtn.addEventListener('click', () => {
        filter = 'active';
        setActiveFilter(showActiveBtn);
        renderTodos();
    });

    showCompletedBtn.addEventListener('click', () => {
        filter = 'completed';
        setActiveFilter(showCompletedBtn);
        renderTodos();
    });

    clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    });

    // アクティブなフィルターボタンを設定
    function setActiveFilter(activeBtn) {
        showAllBtn.classList.remove('active');
        showActiveBtn.classList.remove('active');
        showCompletedBtn.classList.remove('active');
        activeBtn.classList.add('active');
    }

    // 初期化
    loadTodos();
});