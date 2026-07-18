/* ============================================
   Olusoji Benjamin Idowu — Portfolio
   Shared JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile sidebar toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var sidebar = document.getElementById('sidebar');

  if (navToggle && sidebar) {
    navToggle.addEventListener('click', function () {
      var isOpen = sidebar.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.textContent = isOpen ? '✕ Close' : '☰ Menu';
    });
  }

  /* ---------- Academic Planner ---------- */
  var taskForm = document.getElementById('task-form');

  if (taskForm) {
    var taskInput = document.getElementById('task-input');
    var taskDate = document.getElementById('task-date');
    var taskListEl = document.getElementById('task-list');
    var emptyMsg = document.getElementById('empty-msg');
    var STORAGE_KEY = 'obi-planner-tasks';

    var tasks = loadTasks();

    function loadTasks() {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    function saveTasks() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) { /* storage unavailable — continue in-memory only */ }
    }

    function formatDate(dateStr) {
      if (!dateStr) return 'No due date';
      var parts = dateStr.split('-');
      if (parts.length !== 3) return dateStr;
      var d = new Date(parts[0], parts[1] - 1, parts[2]);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }

    function render() {
      taskListEl.innerHTML = '';

      if (tasks.length === 0) {
        emptyMsg.style.display = 'block';
        return;
      }
      emptyMsg.style.display = 'none';

      tasks.forEach(function (task) {
        var item = document.createElement('div');
        item.className = 'task-item' + (task.done ? ' done' : '');
        item.dataset.id = task.id;

        var check = document.createElement('button');
        check.className = 'task-check';
        check.type = 'button';
        check.setAttribute('aria-label', task.done ? 'Mark as not completed' : 'Mark as completed');
        check.addEventListener('click', function () { toggleTask(task.id); });

        var text = document.createElement('span');
        text.className = 'task-text';
        text.textContent = task.text;

        var due = document.createElement('span');
        due.className = 'task-due';
        due.textContent = formatDate(task.due);

        var del = document.createElement('button');
        del.className = 'task-del';
        del.type = 'button';
        del.textContent = '✕';
        del.setAttribute('aria-label', 'Delete task');
        del.addEventListener('click', function () { deleteTask(task.id); });

        item.appendChild(check);
        item.appendChild(text);
        item.appendChild(due);
        item.appendChild(del);
        taskListEl.appendChild(item);
      });
    }

    function addTask(text, due) {
      tasks.push({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        text: text,
        due: due,
        done: false
      });
      saveTasks();
      render();
    }

    function toggleTask(id) {
      tasks = tasks.map(function (t) {
        if (t.id === id) t.done = !t.done;
        return t;
      });
      saveTasks();
      render();
    }

    function deleteTask(id) {
      tasks = tasks.filter(function (t) { return t.id !== id; });
      saveTasks();
      render();
    }

    taskForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = taskInput.value.trim();
      if (!text) return;
      addTask(text, taskDate.value);
      taskInput.value = '';
      taskDate.value = '';
      taskInput.focus();
    });

    render();
  }

  /* ---------- Contact form validation ---------- */
  var contactForm = document.getElementById('contact-form');

  if (contactForm) {
    var nameField = document.getElementById('name');
    var emailField = document.getElementById('email');
    var phoneField = document.getElementById('phone');
    var messageField = document.getElementById('message');
    var statusBox = document.getElementById('form-status');

    var errName = document.getElementById('err-name');
    var errEmail = document.getElementById('err-email');
    var errPhone = document.getElementById('err-phone');
    var errMessage = document.getElementById('err-message');

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var phonePattern = /^\d+$/;

    function setError(el, msg) { el.textContent = msg; }

    function validate() {
      var valid = true;

      setError(errName, '');
      setError(errEmail, '');
      setError(errPhone, '');
      setError(errMessage, '');

      if (nameField.value.trim() === '') {
        setError(errName, 'Please enter your name.');
        valid = false;
      }

      if (emailField.value.trim() === '') {
        setError(errEmail, 'Please enter your email address.');
        valid = false;
      } else if (!emailPattern.test(emailField.value.trim())) {
        setError(errEmail, 'Please enter a valid email address.');
        valid = false;
      }

      if (phoneField.value.trim() === '') {
        setError(errPhone, 'Please enter your phone number.');
        valid = false;
      } else if (!phonePattern.test(phoneField.value.trim())) {
        setError(errPhone, 'Phone number should contain digits only.');
        valid = false;
      }

      if (messageField.value.trim() === '') {
        setError(errMessage, 'Please enter a message.');
        valid = false;
      }

      return valid;
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      statusBox.classList.remove('show');

      if (validate()) {
        statusBox.classList.add('show');
        contactForm.reset();
      }
    });
  }

});
