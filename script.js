// Grab our ingredients
const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Event listener for the "+" button
addBtn.onclick = () => {
    addNewTask();
};

// Also let people press "Enter" to add a task (professional touch)
taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addNewTask();
    }
});

function addNewTask() {
    const taskText = taskInput.value.trim();

    // 1. Check if the input is empty
    if (taskText === "") {
        return; // Stop here if empty
    }

    // 2. Create the list item
    const li = document.createElement('li');
    
    // Structure the inside: Text and Delete Button
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">✕</button>
    `;
    
    // 3. Add the logic (Interactivity)

    // Make clicking the text strike it through
    li.querySelector('span').onclick = () => {
        li.classList.toggle('completed');
    };

    // Make clicking the trash delete it
    const delBtn = li.querySelector('.delete-btn');
    delBtn.onclick = () => {
        li.remove();
    };
    
    // 4. Place it on the notepad
    taskList.appendChild(li);
    
    // 5. Clear the input and refocus
    taskInput.value = ""; 
    taskInput.focus();
}