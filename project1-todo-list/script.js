// Project 1: Interactive To-Do List
// Your code goes here!

// Hint: Start by selecting the elements you need from the HTML
// Then add event listeners to make them interactive

// Select elements using the correct IDs from the HTML
const bt_add = document.querySelector('#addBtn');

const bt_clear = document.querySelector('#clearCompletedBtn');
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');

function logEvent(action,task){
    const logData={
        timestamp: new Date().toISOString(),
        action:action,
        task:task
    };
    fetch('/log', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(logData)
    });
}

bt_add.addEventListener('click', function(e) {
    e.preventDefault();
    const task = input.value.trim();
    if (task === '') {
        alert('Please enter a task.');
        return;
    }
     const li = document.createElement('li');
      // Create a span for the task text
    const taskText = document.createElement('span');
    taskText.textContent = task;

    // Create timestamp
    const timestamp = document.createElement('small');
    const now = new Date();
    timestamp.textContent = now.toLocaleString(); // Shows date and time
    timestamp.style.color = '#666';
    timestamp.style.fontSize = '12px';
    timestamp.style.marginLeft = 'auto'; // Pushes it to the right

     // Log the add event
    logEvent('TASK_ADDED', task);

    // Create a checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');
    
    // Add click event to toggle complete/incomplete
    checkbox.addEventListener('change', function() {
        if (checkbox.checked) {
            li.style.backgroundColor = '#d3ffd3'; // light green for completed
            li.classList.add('completed');
            logEvent('TASK_COMPLETED', task);
        } else {
            li.style.backgroundColor = '#acb9c7'; // reset background color
            li.classList.remove('completed');
            logEvent('TASK_INCOMPLETE', task);
        }
    });
    
    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(timestamp);
    list.appendChild(li);
});
bt_clear.addEventListener('click', function(e) {
    e.preventDefault();
    const items = list.querySelectorAll('li');
    items.forEach(function(item) {
        if (item.classList.contains('completed')) {
            const taskText = item.querySelector('span').textContent;
            logEvent('TASK_DELETED', taskText);
            list.removeChild(item);
        }
    }); 
});

