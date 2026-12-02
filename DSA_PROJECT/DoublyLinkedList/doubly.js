"use strict";


/* =========================================
   DOUBLY LINKED LIST
========================================= */

class Node {

    constructor(value) {

        this.value = value;

        this.prev = null;

        this.next = null;

    }

}


class DoublyLinkedList {

    constructor() {

        this.head = null;

        this.tail = null;

        this.size = 0;

    }


    /* =========================================
       INSERT FRONT
    ========================================== */

    insertFront(value) {

        const newNode = new Node(value);

        if (this.head === null) {

            this.head = newNode;

            this.tail = newNode;

        } else {

            newNode.next = this.head;

            this.head.prev = newNode;

            this.head = newNode;

        }

        this.size++;

    }


    /* =========================================
       INSERT END
    ========================================== */

    insertEnd(value) {

        const newNode = new Node(value);

        if (this.tail === null) {

            this.head = newNode;

            this.tail = newNode;

        } else {

            newNode.prev = this.tail;

            this.tail.next = newNode;

            this.tail = newNode;

        }

        this.size++;

    }


    /* =========================================
       INSERT AT POSITION
    ========================================== */

    insertAt(value, position) {

        if (position < 0 || position > this.size) {

            return false;

        }


        if (position === 0) {

            this.insertFront(value);

            return true;

        }


        if (position === this.size) {

            this.insertEnd(value);

            return true;

        }


        const newNode = new Node(value);

        const current = this.getNode(position);

        const previous = current.prev;


        newNode.prev = previous;

        newNode.next = current;

        previous.next = newNode;

        current.prev = newNode;

        this.size++;

        return true;

    }


    /* =========================================
       DELETE FRONT
    ========================================== */

    deleteFront() {

        if (this.head === null) {

            return null;

        }

        const deletedValue = this.head.value;


        if (this.size === 1) {

            this.head = null;

            this.tail = null;

        } else {

            this.head = this.head.next;

            this.head.prev = null;

        }

        this.size--;

        return deletedValue;

    }


    /* =========================================
       DELETE END
    ========================================== */

    deleteEnd() {

        if (this.tail === null) {

            return null;

        }

        const deletedValue = this.tail.value;


        if (this.size === 1) {

            this.head = null;

            this.tail = null;

        } else {

            this.tail = this.tail.prev;

            this.tail.next = null;

        }

        this.size--;

        return deletedValue;

    }


    /* =========================================
       DELETE AT POSITION
    ========================================== */

    deleteAt(position) {

        if (
            position < 0 ||
            position >= this.size
        ) {

            return null;

        }


        if (position === 0) {

            return this.deleteFront();

        }


        if (position === this.size - 1) {

            return this.deleteEnd();

        }


        const current = this.getNode(position);

        const previous = current.prev;

        const next = current.next;


        previous.next = next;

        next.prev = previous;

        this.size--;


        return current.value;

    }


    /* =========================================
       GET NODE
    ========================================== */

    getNode(position) {

        if (
            position < 0 ||
            position >= this.size
        ) {

            return null;

        }


        let current;


        /*
         * A doubly linked list can traverse
         * from either direction.
         */

        if (position <= this.size / 2) {

            current = this.head;

            for (
                let i = 0;
                i < position;
                i++
            ) {

                current = current.next;

            }

        } else {

            current = this.tail;

            for (
                let i = this.size - 1;
                i > position;
                i--
            ) {

                current = current.prev;

            }

        }


        return current;

    }


    /* =========================================
       SEARCH
    ========================================== */

    search(value) {

        let current = this.head;

        let index = 0;


        while (current !== null) {

            if (current.value === value) {

                return index;

            }

            current = current.next;

            index++;

        }


        return -1;

    }


    /* =========================================
       REVERSE
    ========================================== */

    reverse() {

        let current = this.head;

        let temp = null;


        while (current !== null) {

            temp = current.prev;

            current.prev = current.next;

            current.next = temp;

            current = current.prev;

        }


        temp = this.head;

        this.head = this.tail;

        this.tail = temp;

    }


    /* =========================================
       CLEAR
    ========================================== */

    clear() {

        this.head = null;

        this.tail = null;

        this.size = 0;

    }


    /* =========================================
       CONVERT TO ARRAY
    ========================================== */

    toArray() {

        const values = [];

        let current = this.head;


        while (current !== null) {

            values.push(current.value);

            current = current.next;

        }


        return values;

    }

}


/* =========================================
   GLOBAL LIST
========================================= */

const list = new DoublyLinkedList();


/* =========================================
   DOM ELEMENTS
========================================= */

const valueInput =
    document.getElementById("valueInput");

const positionInput =
    document.getElementById("positionInput");

const insertFrontBtn =
    document.getElementById("insertFrontBtn");

const insertEndBtn =
    document.getElementById("insertEndBtn");

const insertPositionBtn =
    document.getElementById("insertPositionBtn");

const deleteFrontBtn =
    document.getElementById("deleteFrontBtn");

const deleteEndBtn =
    document.getElementById("deleteEndBtn");

const deletePositionBtn =
    document.getElementById("deletePositionBtn");

const searchBtn =
    document.getElementById("searchBtn");

const resetBtn =
    document.getElementById("resetBtn");

const listCanvas =
    document.getElementById("listCanvas");

const emptyState =
    document.getElementById("emptyState");

const statusText =
    document.getElementById("statusText");

const sizeValue =
    document.getElementById("sizeValue");

const headValue =
    document.getElementById("headValue");

const tailValue =
    document.getElementById("tailValue");

const logContent =
    document.getElementById("logContent");


/* =========================================
   LOG COUNTER
========================================= */

let operationCount = 0;


/* =========================================
   READ VALUE
========================================= */

function getValue() {

    const rawValue = valueInput.value.trim();

    if (rawValue === "") {

        showError("Please enter a value.");

        return null;

    }


    const value = Number(rawValue);


    if (Number.isNaN(value)) {

        showError("Please enter a valid number.");

        return null;

    }


    return value;

}


/* =========================================
   READ POSITION
========================================= */

function getPosition() {

    const rawPosition =
        positionInput.value.trim();


    if (rawPosition === "") {

        showError("Please enter a position.");

        return null;

    }


    const position = Number(rawPosition);


    if (
        !Number.isInteger(position) ||
        position < 0
    ) {

        showError("Position must be a non-negative integer.");

        return null;

    }


    return position;

}


/* =========================================
   STATUS
========================================= */

function setStatus(message, type = "normal") {

    statusText.textContent = message;


    const indicator =
        document.querySelector(".status-indicator");


    if (!indicator) {

        return;

    }


    if (type === "success") {

        indicator.style.background = "#789582";

        indicator.style.boxShadow =
            "0 0 8px rgba(120, 149, 130, 0.4)";

    } else if (type === "error") {

        indicator.style.background = "#a87878";

        indicator.style.boxShadow =
            "0 0 8px rgba(168, 120, 120, 0.4)";

    } else {

        indicator.style.background = "#718077";

        indicator.style.boxShadow =
            "0 0 8px rgba(113, 128, 119, 0.35)";

    }

}


/* =========================================
   SUCCESS
========================================= */

function showSuccess(message) {

    setStatus(message, "success");

}


/* =========================================
   ERROR
========================================= */

function showError(message) {

    setStatus(message, "error");

}


/* =========================================
   ADD LOG
========================================= */

function addLog(message, type = "normal") {

    const firstItem =
        logContent.querySelector(".muted");


    if (
        firstItem &&
        firstItem.textContent.includes("Waiting")
    ) {

        logContent.innerHTML = "";

    }


    operationCount++;


    const item =
        document.createElement("div");


    item.className = `log-item ${type}`;


    item.innerHTML = `
        <span class="log-number">
            ${String(operationCount).padStart(2, "0")}
        </span>
        ${escapeHtml(message)}
    `;


    logContent.prepend(item);

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   UPDATE STATS
========================================= */

function updateStats() {

    sizeValue.textContent = list.size;

    headValue.textContent =
        list.head === null
            ? "NULL"
            : String(list.head.value);

    tailValue.textContent =
        list.tail === null
            ? "NULL"
            : String(list.tail.value);

}


/* =========================================
   CREATE NODE
========================================= */

function createNodeElement(node, index) {

    const wrapper =
        document.createElement("div");

    wrapper.className = "node-wrapper";


    const indexElement =
        document.createElement("div");

    indexElement.className = "node-index";

    indexElement.textContent =
        `INDEX ${index}`;


    const nodeElement =
        document.createElement("div");

    nodeElement.className = "node";


    const top =
        document.createElement("div");

    top.className = "node-top";


    const prevLabel =
        document.createElement("div");

    prevLabel.className = "pointer-cell";

    prevLabel.textContent = "PREV";


    const dataLabel =
        document.createElement("div");

    dataLabel.className = "data-cell";

    dataLabel.textContent = "DATA";


    const nextLabel =
        document.createElement("div");

    nextLabel.className = "pointer-cell";

    nextLabel.textContent = "NEXT";


    top.appendChild(prevLabel);

    top.appendChild(dataLabel);

    top.appendChild(nextLabel);


    const value =
        document.createElement("div");

    value.className = "node-value";

    value.textContent = node.value;


    const bottom =
        document.createElement("div");

    bottom.className = "node-bottom";


    const prevValue =
        document.createElement("div");

    prevValue.className = "pointer-value";

    prevValue.textContent =
        node.prev === null
            ? "NULL"
            : node.prev.value;


    const nextValue =
        document.createElement("div");

    nextValue.className =
        "pointer-value next";

    nextValue.textContent =
        node.next === null
            ? "NULL"
            : node.next.value;


    bottom.appendChild(prevValue);

    bottom.appendChild(nextValue);


    nodeElement.appendChild(top);

    nodeElement.appendChild(value);

    nodeElement.appendChild(bottom);


    wrapper.appendChild(indexElement);

    wrapper.appendChild(nodeElement);


    return wrapper;

}


/* =========================================
   CREATE CONNECTOR
========================================= */

function createConnector(direction) {

    const connector =
        document.createElement("div");

    connector.className =
        `pointer-connector ${direction}`;


    return connector;

}


/* =========================================
   CREATE NULL
========================================= */

function createNullLabel() {

    const container =
        document.createElement("div");

    container.className = "null-arrow";


    const line =
        document.createElement("div");

    line.className = "null-arrow-line";


    const label =
        document.createElement("div");

    label.className = "null-label";

    label.textContent = "NULL";


    container.appendChild(line);

    container.appendChild(label);


    return container;

}


/* =========================================
   RENDER LIST
========================================= */

function renderList() {

    listCanvas.innerHTML = "";


    if (list.size === 0) {

        const empty =
            document.createElement("div");

        empty.id = "emptyState";

        empty.className = "empty-state";

        empty.innerHTML = `
            <div class="empty-icon">
                NULL
            </div>

            <p>
                Doubly linked list is empty
            </p>

            <span>
                Insert a node to begin
            </span>
        `;


        listCanvas.appendChild(empty);

        updateStats();

        return;

    }


    const row =
        document.createElement("div");

    row.className = "node-row";


    /*
     * Left NULL
     */

    row.appendChild(createNullLabel());


    let current = list.head;

    let index = 0;


    while (current !== null) {

        const nodeWrapper =
            createNodeElement(current, index);


        row.appendChild(nodeWrapper);


        /*
         * Add connection between nodes.
         */

        if (current.next !== null) {

            const connector =
                createConnector("forward");

            row.appendChild(connector);

        }


        current = current.next;

        index++;

    }


    /*
     * Right NULL
     */

    row.appendChild(createNullLabel());


    listCanvas.appendChild(row);


    updateStats();

}


/* =========================================
   FIND NODE ELEMENTS
========================================= */

function getRenderedNodes() {

    return Array.from(
        document.querySelectorAll(".node")
    );

}


/* =========================================
   HIGHLIGHT NODE
========================================= */

function highlightNode(index) {

    const nodes =
        getRenderedNodes();


    if (
        index < 0 ||
        index >= nodes.length
    ) {

        return;

    }


    nodes[index].classList.add("highlight");


    setTimeout(() => {

        nodes[index].classList.remove("highlight");

    }, 1200);

}


/* =========================================
   CLEAR INPUTS
========================================= */

function clearInputs() {

    valueInput.value = "";

    positionInput.value = "";

}


/* =========================================
   INSERT FRONT
========================================= */

insertFrontBtn.addEventListener(
    "click",
    () => {

        const value = getValue();


        if (value === null) {

            return;

        }


        list.insertFront(value);


        renderList();


        showSuccess(
            `Inserted ${value} at the front.`
        );


        addLog(
            `INSERT FRONT → ${value}`,
            "success"
        );


        clearInputs();

    }
);


/* =========================================
   INSERT END
========================================= */

insertEndBtn.addEventListener(
    "click",
    () => {

        const value = getValue();


        if (value === null) {

            return;

        }


        list.insertEnd(value);


        renderList();


        showSuccess(
            `Inserted ${value} at the end.`
        );


        addLog(
            `INSERT END → ${value}`,
            "success"
        );


        clearInputs();

    }
);


/* =========================================
   INSERT POSITION
========================================= */

insertPositionBtn.addEventListener(
    "click",
    () => {

        const value = getValue();


        if (value === null) {

            return;

        }


        const position =
            getPosition();


        if (position === null) {

            return;

        }


        if (position > list.size) {

            showError(
                `Invalid position. Use 0 to ${list.size}.`
            );

            return;

        }


        list.insertAt(
            value,
            position
        );


        renderList();


        showSuccess(
            `Inserted ${value} at position ${position}.`
        );


        addLog(
            `INSERT POSITION ${position} → ${value}`,
            "success"
        );


        clearInputs();

    }
);


/* =========================================
   DELETE FRONT
========================================= */

deleteFrontBtn.addEventListener(
    "click",
    () => {

        if (list.size === 0) {

            showError(
                "Cannot delete from an empty list."
            );

            return;

        }


        const deleted =
            list.deleteFront();


        renderList();


        showSuccess(
            `Deleted ${deleted} from the front.`
        );


        addLog(
            `DELETE FRONT → ${deleted}`,
            "success"
        );

    }
);


/* =========================================
   DELETE END
========================================= */

deleteEndBtn.addEventListener(
    "click",
    () => {

        if (list.size === 0) {

            showError(
                "Cannot delete from an empty list."
            );

            return;

        }


        const deleted =
            list.deleteEnd();


        renderList();


        showSuccess(
            `Deleted ${deleted} from the end.`
        );


        addLog(
            `DELETE END → ${deleted}`,
            "success"
        );

    }
);


/* =========================================
   DELETE POSITION
========================================= */

deletePositionBtn.addEventListener(
    "click",
    () => {

        if (list.size === 0) {

            showError(
                "Cannot delete from an empty list."
            );

            return;

        }


        const position =
            getPosition();


        if (position === null) {

            return;

        }


        if (position >= list.size) {

            showError(
                `Invalid position. Use 0 to ${list.size - 1}.`
            );

            return;

        }


        const deleted =
            list.deleteAt(position);


        renderList();


        showSuccess(
            `Deleted ${deleted} from position ${position}.`
        );


        addLog(
            `DELETE POSITION ${position} → ${deleted}`,
            "success"
        );


        positionInput.value = "";

    }
);


/* =========================================
   SEARCH
========================================= */

searchBtn.addEventListener(
    "click",
    () => {

        const value = getValue();


        if (value === null) {

            return;

        }


        if (list.size === 0) {

            showError(
                "Cannot search an empty list."
            );

            return;

        }


        const index =
            list.search(value);


        if (index === -1) {

            showError(
                `${value} was not found in the list.`
            );


            addLog(
                `SEARCH → ${value} → NOT FOUND`,
                "error"
            );


        } else {

            showSuccess(
                `${value} found at position ${index}.`
            );


            addLog(
                `SEARCH → ${value} → FOUND AT ${index}`,
                "success"
            );


            highlightNode(index);

        }

    }
);





/* =========================================
   RESET
========================================= */

resetBtn.addEventListener(
    "click",
    () => {

        list.clear();


        renderList();


        setStatus(
            "List reset. Ready for a new operation."
        );


        addLog(
            "RESET → list cleared",
            "normal"
        );


        clearInputs();

    }
);


/* =========================================
   ENTER KEY
========================================= */

valueInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            insertEndBtn.click();

        }

    }
);


positionInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            insertPositionBtn.click();

        }

    }
);


/* =========================================
   INITIAL RENDER
========================================= */

renderList();