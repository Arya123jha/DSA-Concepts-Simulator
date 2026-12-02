/* =====================================================
   SINGLY LINKED LIST VISUALIZER
===================================================== */


/* =====================================================
   NODE
===================================================== */

class Node {

    constructor(data) {

        this.data = data;

        this.next = null;

    }

}


/* =====================================================
   SINGLY LINKED LIST
===================================================== */

class SinglyLinkedList {

    constructor() {

        this.head = null;

        this.size = 0;

    }


    /* ================================================
       INSERT AT BEGINNING
    ================================================= */

    insertAtBeginning(data) {

        const newNode = new Node(data);

        newNode.next = this.head;

        this.head = newNode;

        this.size++;

    }


    /* ================================================
       INSERT AT END
    ================================================= */

    insertAtEnd(data) {

        const newNode = new Node(data);


        if (this.head === null) {

            this.head = newNode;

            this.size++;

            return;

        }


        let current = this.head;


        while (current.next !== null) {

            current = current.next;

        }


        current.next = newNode;

        this.size++;

    }


    /* ================================================
       INSERT AT POSITION
       
       Position starts from 0.
    ================================================= */

    insertAtPosition(data, position) {

        if (
            position < 0 ||
            position > this.size
        ) {

            return false;

        }


        if (position === 0) {

            this.insertAtBeginning(data);

            return true;

        }


        if (position === this.size) {

            this.insertAtEnd(data);

            return true;

        }


        const newNode = new Node(data);

        let current = this.head;


        for (
            let i = 0;
            i < position - 1;
            i++
        ) {

            current = current.next;

        }


        newNode.next = current.next;

        current.next = newNode;

        this.size++;

        return true;

    }


    /* ================================================
       DELETE FROM BEGINNING
    ================================================= */

    deleteFromBeginning() {

        if (this.head === null) {

            return null;

        }


        const deletedValue = this.head.data;

        this.head = this.head.next;

        this.size--;

        return deletedValue;

    }


    /* ================================================
       DELETE FROM END
    ================================================= */

    deleteFromEnd() {

        if (this.head === null) {

            return null;

        }


        if (this.head.next === null) {

            const value = this.head.data;

            this.head = null;

            this.size--;

            return value;

        }


        let current = this.head;


        while (
            current.next.next !== null
        ) {

            current = current.next;

        }


        const value = current.next.data;

        current.next = null;

        this.size--;

        return value;

    }


    /* ================================================
       DELETE AT POSITION
    ================================================= */

    deleteAtPosition(position) {

        if (
            position < 0 ||
            position >= this.size
        ) {

            return null;

        }


        if (position === 0) {

            return this.deleteFromBeginning();

        }


        let current = this.head;


        for (
            let i = 0;
            i < position - 1;
            i++
        ) {

            current = current.next;

        }


        const deletedValue =
            current.next.data;


        current.next =
            current.next.next;


        this.size--;

        return deletedValue;

    }


    /* ================================================
       SEARCH
    ================================================= */

    search(value) {

        let current = this.head;

        let index = 0;


        while (current !== null) {

            if (current.data === value) {

                return index;

            }

            current = current.next;

            index++;

        }


        return -1;

    }



    /* ================================================
       RESET
    ================================================= */

    clear() {

        this.head = null;

        this.size = 0;

    }


    /* ================================================
       CONVERT TO ARRAY
    ================================================= */

    toArray() {

        const result = [];

        let current = this.head;


        while (current !== null) {

            result.push(current.data);

            current = current.next;

        }


        return result;

    }

}


/* =====================================================
   CREATE LIST
===================================================== */

const list = new SinglyLinkedList();


/* =====================================================
   DOM ELEMENTS
===================================================== */

const valueInput =
    document.getElementById("valueInput");

const positionInput =
    document.getElementById("positionInput");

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

const logContent =
    document.getElementById("logContent");


/* =====================================================
   HELPER: GET VALUE
===================================================== */

function getValue() {

    const value =
        Number(valueInput.value);


    if (
        valueInput.value.trim() === "" ||
        Number.isNaN(value)
    ) {

        showStatus(
            "Please enter a valid value.",
            "error"
        );

        return null;

    }


    return value;

}


/* =====================================================
   HELPER: GET POSITION
===================================================== */

function getPosition() {

    const position =
        Number(positionInput.value);


    if (
        positionInput.value.trim() === "" ||
        Number.isNaN(position) ||
        !Number.isInteger(position)
    ) {

        showStatus(
            "Please enter a valid integer position.",
            "error"
        );

        return null;

    }


    return position;

}


/* =====================================================
   STATUS
===================================================== */

function showStatus(message, type = "normal") {

    statusText.textContent = message;

    const indicator =
        document.querySelector(
            ".status-indicator"
        );


    if (type === "error") {

        indicator.style.background =
            "#ff625f";

        indicator.style.boxShadow =
            "0 0 7px rgba(255,98,95,0.7)";

    }

    else if (type === "success") {

        indicator.style.background =
            "#4ee69a";

        indicator.style.boxShadow =
            "0 0 7px rgba(78,230,154,0.7)";

    }

    else {

        indicator.style.background =
            "#d4af37";

        indicator.style.boxShadow =
            "0 0 7px rgba(212,175,55,0.7)";

    }

}


/* =====================================================
   OPERATION LOG
===================================================== */

function addLog(operation, value = "") {

    const oldMessage =
        logContent.querySelector(".muted");

    if (oldMessage) {

        oldMessage.remove();

    }


    const item =
        document.createElement("div");


    item.className = "log-item";


    item.innerHTML = `

        <span class="operation">
            ${operation}
        </span>

        ${value !== ""
            ? ` <span class="value">${value}</span>`
            : ""
        }

    `;


    logContent.prepend(item);


    /* Keep only latest 8 logs */

    while (
        logContent.children.length > 8
    ) {

        logContent.lastElementChild.remove();

    }

}


/* =====================================================
   UPDATE STATISTICS
===================================================== */

function updateStats() {

    sizeValue.textContent =
        list.size;


    headValue.textContent =
        list.head === null
            ? "NULL"
            : list.head.data;

}


/* =====================================================
   RENDER LIST
===================================================== */

function renderList(highlightIndex = -1) {

    listCanvas.innerHTML = "";


    /* Empty list */

    if (list.head === null) {

        listCanvas.appendChild(
            emptyState
        );

        return;

    }


    const wrapper =
        document.createElement("div");


    wrapper.className =
        "list-wrapper";


    let current = list.head;

    let index = 0;


    while (current !== null) {

        const nodeWrapper =
            document.createElement("div");


        nodeWrapper.className =
            "node-wrapper";


        /* =========================================
           NODE
        ========================================== */

        const node =
            document.createElement("div");


        node.className = "node";


        if (index === highlightIndex) {

            node.classList.add(
                "search-highlight"
            );

        }


        /* Newest node animation */

        if (
            window.lastInsertedIndex === index
        ) {

            node.classList.add(
                "new-node"
            );

        }


        /* =========================================
           INDEX
        ========================================== */

        const indexLabel =
            document.createElement("div");


        indexLabel.className =
            "node-index";


        indexLabel.textContent =
            index;


        node.appendChild(indexLabel);


        /* =========================================
           HEAD
        ========================================== */

        if (index === 0) {

            const headLabel =
                document.createElement("div");


            headLabel.className =
                "head-label";


            headLabel.textContent =
                "HEAD";


            node.appendChild(headLabel);

        }


        /* =========================================
           DATA
        ========================================== */

        const data =
            document.createElement("div");


        data.className =
            "node-data";


        data.textContent =
            current.data;


        /* =========================================
           NEXT
        ========================================== */

        const next =
            document.createElement("div");


        next.className =
            "node-next";


        next.textContent =
            current.next === null
                ? "NULL"
                : "NEXT";


        node.appendChild(data);

        node.appendChild(next);


        nodeWrapper.appendChild(node);


        /* =========================================
           ARROW
        ========================================== */

        if (current.next !== null) {

            const arrow =
                document.createElement("div");


            arrow.className =
                "node-arrow";


            nodeWrapper.appendChild(
                arrow
            );

        }


        else {

            const nullNode =
                document.createElement("div");


            nullNode.className =
                "null-node";


            nullNode.textContent =
                "NULL";


            nodeWrapper.appendChild(
                nullNode
            );

        }


        wrapper.appendChild(
            nodeWrapper
        );


        current =
            current.next;

        index++;

    }


    listCanvas.appendChild(wrapper);


    window.lastInsertedIndex = -1;

}


/* =====================================================
   INSERT FRONT
===================================================== */

document
    .getElementById("insertFrontBtn")
    .addEventListener("click", () => {

        const value = getValue();

        if (value === null) return;


        list.insertAtBeginning(value);


        window.lastInsertedIndex = 0;


        renderList();


        updateStats();


        showStatus(
            `Inserted ${value} at the beginning.`,
            "success"
        );


        addLog(
            "INSERT FRONT →",
            value
        );


        valueInput.value = "";

    });


/* =====================================================
   INSERT END
===================================================== */

document
    .getElementById("insertEndBtn")
    .addEventListener("click", () => {

        const value = getValue();

        if (value === null) return;


        const index =
            list.size;


        list.insertAtEnd(value);


        window.lastInsertedIndex = index;


        renderList();


        updateStats();


        showStatus(
            `Inserted ${value} at the end.`,
            "success"
        );


        addLog(
            "INSERT END →",
            value
        );


        valueInput.value = "";

    });


/* =====================================================
   INSERT AT POSITION
===================================================== */

document
    .getElementById("insertPositionBtn")
    .addEventListener("click", () => {

        const value = getValue();

        if (value === null) return;


        const position = getPosition();

        if (position === null) return;


        if (
            position < 0 ||
            position > list.size
        ) {

            showStatus(
                `Position must be between 0 and ${list.size}.`,
                "error"
            );

            return;

        }


        list.insertAtPosition(
            value,
            position
        );


        window.lastInsertedIndex =
            position;


        renderList();


        updateStats();


        showStatus(
            `Inserted ${value} at position ${position}.`,
            "success"
        );


        addLog(
            `INSERT POSITION ${position} →`,
            value
        );


        valueInput.value = "";

        positionInput.value = "";

    });


/* =====================================================
   DELETE FRONT
===================================================== */

document
    .getElementById("deleteFrontBtn")
    .addEventListener("click", () => {

        if (list.size === 0) {

            showStatus(
                "Cannot delete. List is empty.",
                "error"
            );

            return;

        }


        const deleted =
            list.deleteFromBeginning();


        renderList();


        updateStats();


        showStatus(
            `Deleted ${deleted} from the beginning.`,
            "success"
        );


        addLog(
            "DELETE FRONT →",
            deleted
        );

    });


/* =====================================================
   DELETE END
===================================================== */

document
    .getElementById("deleteEndBtn")
    .addEventListener("click", () => {

        if (list.size === 0) {

            showStatus(
                "Cannot delete. List is empty.",
                "error"
            );

            return;

        }


        const deleted =
            list.deleteFromEnd();


        renderList();


        updateStats();


        showStatus(
            `Deleted ${deleted} from the end.`,
            "success"
        );


        addLog(
            "DELETE END →",
            deleted
        );

    });


/* =====================================================
   DELETE AT POSITION
===================================================== */

document
    .getElementById("deletePositionBtn")
    .addEventListener("click", () => {

        const position = getPosition();

        if (position === null) return;


        if (
            position < 0 ||
            position >= list.size
        ) {

            showStatus(
                `Position must be between 0 and ${list.size - 1}.`,
                "error"
            );

            return;

        }


        const deleted =
            list.deleteAtPosition(
                position
            );


        renderList();


        updateStats();


        showStatus(
            `Deleted ${deleted} from position ${position}.`,
            "success"
        );


        addLog(
            `DELETE POSITION ${position} →`,
            deleted
        );


        positionInput.value = "";

    });


/* =====================================================
   SEARCH
===================================================== */

document
    .getElementById("searchBtn")
    .addEventListener("click", () => {

        const value = getValue();

        if (value === null) return;


        const index =
            list.search(value);


        if (index === -1) {

            renderList();

            showStatus(
                `${value} was not found in the list.`,
                "error"
            );


            addLog(
                "SEARCH → NOT FOUND",
                value
            );


        }

        else {

            renderList(index);

            showStatus(
                `${value} found at position ${index}.`,
                "success"
            );


            addLog(
                `SEARCH → POSITION ${index}`,
                value
            );

        }

    });




/* =====================================================
   RESET
===================================================== */

document
    .getElementById("resetBtn")
    .addEventListener("click", () => {

        list.clear();


        renderList();


        updateStats();


        showStatus(
            "Linked list has been reset.",
            "normal"
        );


        logContent.innerHTML = `

            <div class="log-item muted">
                Waiting for operation...
            </div>

        `;

    });


/* =====================================================
   ENTER KEY
===================================================== */

valueInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            document
                .getElementById("insertEndBtn")
                .click();

        }

    }
);


/* =====================================================
   INITIAL RENDER
===================================================== */

updateStats();

renderList();