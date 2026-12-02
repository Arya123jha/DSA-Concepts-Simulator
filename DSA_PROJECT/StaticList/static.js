/* =====================================================
   STATIC LIST VISUALIZER
   ===================================================== */


/* =====================================================
   STATE
   ===================================================== */

let capacity = 8;
let list = [];
let lastOperation = "None";


/* =====================================================
   DOM ELEMENTS
   ===================================================== */

const capacityInput = document.getElementById("capacityInput");
const valueInput = document.getElementById("valueInput");
const indexInput = document.getElementById("indexInput");

const createBtn = document.getElementById("createBtn");
const insertBtn = document.getElementById("insertBtn");
const deleteBtn = document.getElementById("deleteBtn");
const updateBtn = document.getElementById("updateBtn");
const searchBtn = document.getElementById("searchBtn");

const clearBtn = document.getElementById("clearBtn");
const randomBtn = document.getElementById("randomBtn");
const resetBtn = document.getElementById("resetBtn");
const clearLogBtn = document.getElementById("clearLogBtn");

const listContainer = document.getElementById("listContainer");
const emptyState = document.getElementById("emptyState");
const logContainer = document.getElementById("logContainer");

const capacityStat = document.getElementById("capacityStat");
const sizeStat = document.getElementById("sizeStat");
const freeStat = document.getElementById("freeStat");
const operationStat = document.getElementById("operationStat");


/* =====================================================
   INITIALIZATION
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initialize();

    createBtn.addEventListener("click", createList);
    insertBtn.addEventListener("click", insertElement);
    deleteBtn.addEventListener("click", deleteElement);
    updateBtn.addEventListener("click", updateElement);
    searchBtn.addEventListener("click", searchElement);

    clearBtn.addEventListener("click", clearList);
    randomBtn.addEventListener("click", generateRandomList);
    resetBtn.addEventListener("click", resetList);
    clearLogBtn.addEventListener("click", clearLogs);

    valueInput.addEventListener("keydown", handleEnterKey);
    indexInput.addEventListener("keydown", handleEnterKey);
    capacityInput.addEventListener("keydown", handleEnterKey);

    render();
});


/* =====================================================
   INITIALIZE
   ===================================================== */

function initialize() {
    capacity = 8;
    list = [];
    lastOperation = "None";
}


/* =====================================================
   CREATE LIST
   ===================================================== */

function createList() {
    const newCapacity = Number(capacityInput.value);

    if (!Number.isInteger(newCapacity) || newCapacity < 1) {
        addLog("Capacity must be at least 1.", "error");
        return;
    }

    if (newCapacity > 20) {
        addLog("Maximum capacity is 20.", "error");
        capacityInput.value = capacity;
        return;
    }

    capacity = newCapacity;
    list = [];
    lastOperation = "Create";

    render();

    addLog(
        `Created a static list with capacity ${capacity}.`,
        "success"
    );
}


/* =====================================================
   INSERT
   ===================================================== */

function insertElement() {
    const value = readValue();

    if (value === null) {
        return;
    }

    if (list.length >= capacity) {
        addLog(
            "Insertion failed: the static list is full.",
            "error"
        );

        return;
    }

    let index;

    if (indexInput.value.trim() === "") {
        index = list.length;
    } else {
        index = Number(indexInput.value);

        if (!Number.isInteger(index)) {
            addLog("Index must be an integer.", "error");
            return;
        }

        if (index < 0 || index > list.length) {
            addLog(
                `Insertion index must be between 0 and ${list.length}.`,
                "error"
            );

            return;
        }
    }

    list.splice(index, 0, value);

    lastOperation = `Insert @ ${index}`;

    render(index);

    addLog(
        `Inserted ${value} at index ${index}.`,
        "success"
    );

    clearOperationInputs();
}


/* =====================================================
   DELETE
   ===================================================== */

function deleteElement() {
    if (list.length === 0) {
        addLog(
            "Deletion failed: the list is empty.",
            "error"
        );

        return;
    }

    const index = readIndex();

    if (index === null) {
        return;
    }

    if (index < 0 || index >= list.length) {
        addLog(
            `Deletion index must be between 0 and ${list.length - 1}.`,
            "error"
        );

        return;
    }

    const removedValue = list[index];

    list.splice(index, 1);

    lastOperation = `Delete @ ${index}`;

    render();

    addLog(
        `Deleted ${removedValue} from index ${index}.`,
        "success"
    );

    clearOperationInputs();
}


/* =====================================================
   UPDATE
   ===================================================== */

function updateElement() {
    if (list.length === 0) {
        addLog(
            "Update failed: the list is empty.",
            "error"
        );

        return;
    }

    const index = readIndex();
    const value = readValue();

    if (index === null || value === null) {
        return;
    }

    if (index < 0 || index >= list.length) {
        addLog(
            `Update index must be between 0 and ${list.length - 1}.`,
            "error"
        );

        return;
    }

    const oldValue = list[index];

    list[index] = value;

    lastOperation = `Update @ ${index}`;

    render(index);

    addLog(
        `Updated index ${index}: ${oldValue} → ${value}.`,
        "success"
    );

    clearOperationInputs();
}


/* =====================================================
   SEARCH
   ===================================================== */

function searchElement() {
    const value = readValue();

    if (value === null) {
        return;
    }

    if (list.length === 0) {
        addLog(
            "Search failed: the list is empty.",
            "error"
        );

        return;
    }

    const index = list.indexOf(value);

    if (index === -1) {
        lastOperation = "Search";

        render();

        addLog(
            `${value} was not found in the list.`,
            "error"
        );

        return;
    }

    lastOperation = `Search → ${index}`;

    render(index);

    addLog(
        `Found ${value} at index ${index}.`,
        "success"
    );
}


/* =====================================================
   CLEAR LIST
   ===================================================== */

function clearList() {
    if (list.length === 0) {
        addLog("List is already empty.", "system");
        return;
    }

    list = [];
    lastOperation = "Clear";

    render();

    addLog(
        "All elements were removed from the list.",
        "success"
    );

    clearOperationInputs();
}


/* =====================================================
   RANDOM LIST
   ===================================================== */

function generateRandomList() {
    if (capacity <= 0) {
        return;
    }

    const count = Math.floor(
        Math.random() * capacity
    ) + 1;

    const generated = [];

    while (generated.length < count) {
        const value = Math.floor(
            Math.random() * 90
        ) + 10;

        if (!generated.includes(value)) {
            generated.push(value);
        }
    }

    list = generated;
    lastOperation = "Random";

    render();

    addLog(
        `Generated ${count} random element${count === 1 ? "" : "s"}.`,
        "success"
    );
}


/* =====================================================
   RESET
   ===================================================== */

function resetList() {
    capacity = 8;
    list = [];
    lastOperation = "Reset";

    capacityInput.value = 8;

    clearOperationInputs();

    render();

    addLog(
        "Visualizer reset to default state.",
        "system"
    );
}


/* =====================================================
   RENDER
   ===================================================== */

function render(activeIndex = -1) {
    renderList(activeIndex);
    updateStatistics();
}


/* =====================================================
   RENDER LIST
   ===================================================== */

function renderList(activeIndex) {
    listContainer.innerHTML = "";

    if (list.length === 0) {
        listContainer.classList.remove("has-items");
        emptyState.classList.add("visible");

        renderEmptySlots();

        return;
    }

    emptyState.classList.remove("visible");
    listContainer.classList.add("has-items");

    for (let i = 0; i < capacity; i++) {
        const cell = document.createElement("div");

        cell.className = "array-cell";

        if (i >= list.length) {
            cell.classList.add("empty");
        }

        if (i === activeIndex) {
            cell.classList.add("active");
        }

        cell.classList.add("animate");

        const indexElement = document.createElement("div");
        indexElement.className = "cell-index";
        indexElement.textContent = `INDEX ${i}`;

        const valueElement = document.createElement("div");
        valueElement.className = "cell-value";

        if (i < list.length) {
            valueElement.textContent = list[i];
        } else {
            valueElement.textContent = "—";
        }

        const addressElement = document.createElement("div");
        addressElement.className = "cell-address";

        addressElement.textContent =
            `MEM[${i}]`;

        cell.appendChild(indexElement);
        cell.appendChild(valueElement);
        cell.appendChild(addressElement);

        listContainer.appendChild(cell);
    }
}


/* =====================================================
   EMPTY SLOTS
   ===================================================== */

function renderEmptySlots() {
    for (let i = 0; i < capacity; i++) {
        const cell = document.createElement("div");

        cell.className = "array-cell empty animate";

        const indexElement = document.createElement("div");
        indexElement.className = "cell-index";
        indexElement.textContent = `INDEX ${i}`;

        const valueElement = document.createElement("div");
        valueElement.className = "cell-value";
        valueElement.textContent = "—";

        const addressElement = document.createElement("div");
        addressElement.className = "cell-address";
        addressElement.textContent = `MEM[${i}]`;

        cell.appendChild(indexElement);
        cell.appendChild(valueElement);
        cell.appendChild(addressElement);

        listContainer.appendChild(cell);
    }
}


/* =====================================================
   STATISTICS
   ===================================================== */

function updateStatistics() {
    capacityStat.textContent = capacity;
    sizeStat.textContent = list.length;
    freeStat.textContent = capacity - list.length;
    operationStat.textContent = lastOperation;
}


/* =====================================================
   INPUT HELPERS
   ===================================================== */

function readValue() {
    const rawValue = valueInput.value.trim();

    if (rawValue === "") {
        addLog(
            "Please enter a value.",
            "error"
        );

        valueInput.focus();

        return null;
    }

    const value = Number(rawValue);

    if (!Number.isFinite(value)) {
        addLog(
            "Value must be a valid number.",
            "error"
        );

        valueInput.focus();

        return null;
    }

    return value;
}


function readIndex() {
    const rawIndex = indexInput.value.trim();

    if (rawIndex === "") {
        addLog(
            "Please enter an index.",
            "error"
        );

        indexInput.focus();

        return null;
    }

    const index = Number(rawIndex);

    if (!Number.isInteger(index)) {
        addLog(
            "Index must be an integer.",
            "error"
        );

        indexInput.focus();

        return null;
    }

    return index;
}


/* =====================================================
   INPUT CLEAR
   ===================================================== */

function clearOperationInputs() {
    valueInput.value = "";
    indexInput.value = "";
}


/* =====================================================
   ENTER KEY
   ===================================================== */

function handleEnterKey(event) {
    if (event.key !== "Enter") {
        return;
    }

    if (event.target === capacityInput) {
        createList();
        return;
    }

    if (event.target === valueInput) {
        insertElement();
        return;
    }

    if (event.target === indexInput) {
        insertElement();
    }
}


/* =====================================================
   OPERATION LOG
   ===================================================== */

function addLog(message, type = "system") {
    const item = document.createElement("div");

    item.className = `log-item ${type}`;

    const marker = document.createElement("span");
    marker.className = "log-marker";

    const text = document.createElement("span");
    text.textContent = message;

    item.appendChild(marker);
    item.appendChild(text);

    logContainer.appendChild(item);

    logContainer.scrollTop =
        logContainer.scrollHeight;
}


/* =====================================================
   CLEAR LOGS
   ===================================================== */

function clearLogs() {
    logContainer.innerHTML = "";

    addLog(
        "Operation log cleared.",
        "system"
    );
}