const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    emptyMessage.style.display = "none";

    const li = document.createElement("li");
    li.className = "task";

    const leftDiv = document.createElement("div");
    leftDiv.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.className = "task-text";
    span.innerText = taskText;

    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function() {

        li.remove();

        if (taskList.children.length === 0) {
            emptyMessage.style.display = "block";
        }

    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
}

taskInput.addEventListener("keypress", function(e) {

    if (e.key === "Enter") {
        addTask();
    }

});

function generateTable() {

    const data = [

        [1, "John Doe", "Developer", "Active"],
        [2, "Jane Smith", "Designer", "Pending"],
        [3, "Bob Johnson", "Manager", "Active"],
        [4, "Alice Brown", "QA Engineer", "Inactive"]

    ];

    const table = document.createElement("table");

    const headerRow = document.createElement("tr");

    const headers = ["ID", "Name", "Role", "Status"];

    for (let i = 0; i < headers.length; i++) {

        const th = document.createElement("th");
        th.textContent = headers[i];
        headerRow.appendChild(th);

    }

    table.appendChild(headerRow);

    for (let i = 0; i < data.length; i++) {

        const row = document.createElement("tr");

        for (let j = 0; j < data[i].length; j++) {

            const td = document.createElement("td");

            td.textContent = data[i][j];

            if (data[i][j] === "Active") {
                td.classList.add("active");
            } else if (data[i][j] === "Pending") {
                td.classList.add("pending");
            } else if (data[i][j] === "Inactive") {
                td.classList.add("inactive");
            }

            row.appendChild(td);
        }

        table.appendChild(row);
    }

    const container = document.getElementById("tableContainer");

    container.innerHTML = "";

    container.appendChild(table);
}

function getRandomColor() {

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}

function createColorBox(color) {

    const box = document.createElement('div');

    box.className = 'color-box';

    box.style.background = color;

    box.textContent = color;

    box.addEventListener('click', () => {

        navigator.clipboard.writeText(color);

        alert("Color copied: " + color);

    });

    return box;
}

function generatePalette() {

    const palette = document.getElementById('palette');

    palette.innerHTML = '';

    for (let i = 0; i < 5; i++) {

        const color = getRandomColor();

        const box = createColorBox(color);

        palette.appendChild(box);
    }
}

generatePalette();