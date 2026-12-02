// ============================================
// CIRCULAR LINKED LIST VISUALIZER
// ============================================


// ============================================
// DOM ELEMENTS
// ============================================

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


const sizeValue =
    document.getElementById("sizeValue");

const headValue =
    document.getElementById("headValue");

const statusText =
    document.getElementById("statusText");

const logContent =
    document.getElementById("logContent");


// ============================================
// NODE
// ============================================

class Node {

    constructor(value) {

        this.value = value;

        this.next = null;
    }
}


// ============================================
// CIRCULAR LINKED LIST
// ============================================

class CircularLinkedList {

    constructor() {

        this.head = null;

        this.size = 0;
    }


    // ========================================
    // INSERT FRONT
    // ========================================

    insertFront(value) {

        const newNode =
            new Node(value);


        // Empty list
        if (this.head === null) {

            this.head = newNode;

            newNode.next = newNode;

            this.size++;

            return;
        }


        // Find last node
        let last = this.head;


        while (last.next !== this.head) {

            last = last.next;
        }


        newNode.next = this.head;

        last.next = newNode;

        this.head = newNode;

        this.size++;
    }


    // ========================================
    // INSERT END
    // ========================================

    insertEnd(value) {

        const newNode =
            new Node(value);


        // Empty list
        if (this.head === null) {

            this.head = newNode;

            newNode.next = newNode;

            this.size++;

            return;
        }


        let last = this.head;


        while (last.next !== this.head) {

            last = last.next;
        }


        last.next = newNode;

        newNode.next = this.head;

        this.size++;
    }


    // ========================================
    // INSERT AT POSITION
    // ========================================

    insertAtPosition(value, position) {

        if (
            position < 0 ||
            position > this.size
        ) {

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


        const newNode =
            new Node(value);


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


    // ========================================
    // DELETE FRONT
    // ========================================

    deleteFront() {

        if (this.head === null) {

            return null;
        }


        const deletedValue =
            this.head.value;


        // Only one node
        if (this.head.next === this.head) {

            this.head = null;

            this.size = 0;

            return deletedValue;
        }


        let last = this.head;


        while (last.next !== this.head) {

            last = last.next;
        }


        this.head =
            this.head.next;

        last.next = this.head;

        this.size--;


        return deletedValue;
    }


    // ========================================
    // DELETE END
    // ========================================

    deleteEnd() {

        if (this.head === null) {

            return null;
        }


        // Only one node
        if (this.head.next === this.head) {

            const deletedValue =
                this.head.value;

            this.head = null;

            this.size = 0;

            return deletedValue;
        }


        let previous = null;

        let current = this.head;


        while (current.next !== this.head) {

            previous = current;

            current = current.next;
        }


        previous.next = this.head;

        this.size--;


        return current.value;
    }


    // ========================================
    // DELETE AT POSITION
    // ========================================

    deleteAtPosition(position) {

        if (
            this.head === null ||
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


        let previous = this.head;


        for (
            let i = 0;
            i < position - 1;
            i++
        ) {

            previous = previous.next;
        }


        const deletedNode =
            previous.next;


        previous.next =
            deletedNode.next;


        this.size--;


        return deletedNode.value;
    }


    // ========================================
    // SEARCH
    // ========================================

    search(value) {

        if (this.head === null) {

            return -1;
        }


        let current = this.head;


        for (
            let i = 0;
            i < this.size;
            i++
        ) {

            if (current.value === value) {

                return i;
            }


            current = current.next;
        }


        return -1;
    }


    // ========================================
    // REVERSE
    // ========================================

    reverse() {

        if (
            this.head === null ||
            this.head.next === this.head
        ) {

            return;
        }


        const oldHead = this.head;

        let previous = null;

        let current = this.head;


        do {

            const nextNode =
                current.next;


            current.next =
                previous;


            previous = current;

            current = nextNode;

        } while (current !== oldHead);


        oldHead.next = previous;

        this.head = previous;
    }


    // ========================================
    // GET VALUES
    // ========================================

    getValues() {

        const values = [];


        if (this.head === null) {

            return values;
        }


        let current = this.head;


        for (
            let i = 0;
            i < this.size;
            i++
        ) {

            values.push(current.value);

            current = current.next;
        }


        return values;
    }
}


// ============================================
// CREATE LIST
// ============================================

const list =
    new CircularLinkedList();


// ============================================
// UI HELPERS
// ============================================

function updateStats() {

    sizeValue.textContent =
        list.size;


    if (list.head === null) {

        headValue.textContent =
            "NULL";

    } else {

        headValue.textContent =
            list.head.value;
    }
}


function setStatus(message) {

    statusText.textContent =
        message;
}


function addLog(
    message,
    type = ""
) {

    const item =
        document.createElement("div");


    item.className =
        `log-item ${type}`;


    item.textContent =
        message;


    logContent.prepend(item);


    while (
        logContent.children.length > 10
    ) {

        logContent.removeChild(
            logContent.lastChild
        );
    }
}


// ============================================
// RENDER LIST
// ============================================

function renderList(
    highlightIndex = -1,
    newIndex = -1
) {

    // Remove previous visualization
    const oldWrapper =
        listCanvas.querySelector(
            ".list-wrapper"
        );


    if (oldWrapper) {

        oldWrapper.remove();
    }


    // Empty list
    if (list.size === 0) {

        emptyState.style.display =
            "flex";

        updateStats();

        return;
    }


    emptyState.style.display =
        "none";


    const values =
        list.getValues();


    const wrapper =
        document.createElement("div");


    wrapper.className =
        "list-wrapper";


    // ========================================
    // CREATE NODES
    // ========================================

    values.forEach(
        (value, index) => {

            const nodeWrapper =
                document.createElement("div");


            nodeWrapper.className =
                "node-wrapper";


            // --------------------------------
            // HEAD LABEL
            // --------------------------------

            if (index === 0) {

                const headLabel =
                    document.createElement("div");


                headLabel.className =
                    "head-label";


                headLabel.textContent =
                    "HEAD";


                nodeWrapper.appendChild(
                    headLabel
                );
            }


            // --------------------------------
            // NODE
            // --------------------------------

            const node =
                document.createElement("div");


            node.className =
                "node";


            if (index === highlightIndex) {

                node.classList.add(
                    "highlight"
                );

                node.classList.add(
                    "search-highlight"
                );
            }


            if (index === newIndex) {

                node.classList.add(
                    "node-new"
                );
            }


            // --------------------------------
            // TOP
            // --------------------------------

            const nodeTop =
                document.createElement("div");


            nodeTop.className =
                "node-top";


            const addressCell =
                document.createElement("div");


            addressCell.className =
                "pointer-cell";


            addressCell.textContent =
                "NODE";


            const dataCell =
                document.createElement("div");


            dataCell.className =
                "data-cell";


            dataCell.textContent =
                "DATA";


            const nextCell =
                document.createElement("div");


            nextCell.className =
                "pointer-cell";


            nextCell.textContent =
                "NEXT";


            nodeTop.appendChild(
                addressCell
            );

            nodeTop.appendChild(
                dataCell
            );

            nodeTop.appendChild(
                nextCell
            );


            // --------------------------------
            // VALUE
            // --------------------------------

            const nodeValue =
                document.createElement("div");


            nodeValue.className =
                "node-value";


            nodeValue.textContent =
                value;


            // --------------------------------
            // BOTTOM
            // --------------------------------

            const nodeBottom =
                document.createElement("div");


            nodeBottom.className =
                "node-bottom";


            const addressValue =
                document.createElement("div");


            addressValue.className =
                "pointer-value";


            addressValue.textContent =
                `N${index}`;


            const nextValue =
                document.createElement("div");


            nextValue.className =
                "pointer-value next";


            if (index === values.length - 1) {

                nextValue.textContent =
                    "HEAD";

            } else {

                nextValue.textContent =
                    `N${index + 1}`;
            }


            nodeBottom.appendChild(
                addressValue
            );

            nodeBottom.appendChild(
                nextValue
            );


            // --------------------------------
            // ASSEMBLE NODE
            // --------------------------------

            node.appendChild(
                nodeTop
            );

            node.appendChild(
                nodeValue
            );

            node.appendChild(
                nodeBottom
            );


            nodeWrapper.appendChild(
                node
            );


            // --------------------------------
            // INDEX
            // --------------------------------

            const indexLabel =
                document.createElement("div");


            indexLabel.className =
                "node-index";


            indexLabel.textContent =
                `[${index}]`;


            nodeWrapper.appendChild(
                indexLabel
            );


            wrapper.appendChild(
                nodeWrapper
            );


            // --------------------------------
            // CONNECTOR
            // --------------------------------

            if (
                index <
                values.length - 1
            ) {

                const connector =
                    document.createElement(
                        "div"
                    );


                connector.className =
                    "pointer-connector";


                connector.classList.add(
                    "forward"
                );


                wrapper.appendChild(
                    connector
                );
            }
        }
    );


    // ========================================
    // CIRCULAR RETURN
    // ========================================

    if (values.length > 1) {

        const returnArea =
            document.createElement("div");


        returnArea.className =
            "circular-return";


        const returnConnector =
            document.createElement("div");


        returnConnector.className =
            "pointer-connector circular";


        const returnLabel =
            document.createElement("div");


        returnLabel.className =
            "circular-return-label";


        returnLabel.textContent =
            "LAST → HEAD";


        returnArea.appendChild(
            returnConnector
        );

        returnArea.appendChild(
            returnLabel
        );


        wrapper.appendChild(
            returnArea
        );
    }


    listCanvas.appendChild(
        wrapper
    );


    updateStats();
}


// ============================================
// INPUT HELPERS
// ============================================

function getValue() {

    const value =
        valueInput.value.trim();


    if (value === "") {

        setStatus(
            "Please enter a value."
        );

        return null;
    }


    const number =
        Number(value);


    if (!Number.isFinite(number)) {

        setStatus(
            "Please enter a valid number."
        );

        return null;
    }


    return number;
}


function getPosition() {

    const value =
        positionInput.value.trim();


    if (value === "") {

        setStatus(
            "Please enter a position."
        );

        return null;
    }


    const position =
        Number(value);


    if (!Number.isInteger(position)) {

        setStatus(
            "Position must be an integer."
        );

        return null;
    }


    return position;
}


// ============================================
// INSERT FRONT
// ============================================

insertFrontBtn.addEventListener(
    "click",
    () => {

        const value =
            getValue();


        if (value === null) {

            return;
        }


        list.insertFront(value);


        renderList(
            -1,
            0
        );


        setStatus(
            `Inserted ${value} at the front.`
        );


        addLog(
            `INSERT FRONT → ${value}`,
            "success"
        );


        valueInput.value = "";
    }
);


// ============================================
// INSERT END
// ============================================

insertEndBtn.addEventListener(
    "click",
    () => {

        const value =
            getValue();


        if (value === null) {

            return;
        }


        const newIndex =
            list.size;


        list.insertEnd(value);


        renderList(
            -1,
            newIndex
        );


        setStatus(
            `Inserted ${value} at the end.`
        );


        addLog(
            `INSERT END → ${value}`,
            "success"
        );


        valueInput.value = "";
    }
);


// ============================================
// INSERT POSITION
// ============================================

insertPositionBtn.addEventListener(
    "click",
    () => {

        const value =
            getValue();


        if (value === null) {

            return;
        }


        const position =
            getPosition();


        if (position === null) {

            return;
        }


        if (
            position < 0 ||
            position > list.size
        ) {

            setStatus(
                `Invalid position. Use 0 to ${list.size}.`
            );

            return;
        }


        list.insertAtPosition(
            value,
            position
        );


        renderList(
            -1,
            position
        );


        setStatus(
            `Inserted ${value} at position ${position}.`
        );


        addLog(
            `INSERT POSITION [${position}] → ${value}`,
            "success"
        );


        valueInput.value = "";

        positionInput.value = "";
    }
);


// ============================================
// DELETE FRONT
// ============================================

deleteFrontBtn.addEventListener(
    "click",
    () => {

        if (list.size === 0) {

            setStatus(
                "Cannot delete. List is empty."
            );

            return;
        }


        const deleted =
            list.deleteFront();


        renderList();


        setStatus(
            `Deleted ${deleted} from the front.`
        );


        addLog(
            `DELETE FRONT → ${deleted}`,
            "delete"
        );
    }
);


// ============================================
// DELETE END
// ============================================

deleteEndBtn.addEventListener(
    "click",
    () => {

        if (list.size === 0) {

            setStatus(
                "Cannot delete. List is empty."
            );

            return;
        }


        const deleted =
            list.deleteEnd();


        renderList();


        setStatus(
            `Deleted ${deleted} from the end.`
        );


        addLog(
            `DELETE END → ${deleted}`,
            "delete"
        );
    }
);


// ============================================
// DELETE POSITION
// ============================================

deletePositionBtn.addEventListener(
    "click",
    () => {

        const position =
            getPosition();


        if (position === null) {

            return;
        }


        if (
            position < 0 ||
            position >= list.size
        ) {

            setStatus(
                `Invalid position. Use 0 to ${list.size - 1}.`
            );

            return;
        }


        const deleted =
            list.deleteAtPosition(
                position
            );


        renderList();


        setStatus(
            `Deleted ${deleted} from position ${position}.`
        );


        addLog(
            `DELETE POSITION [${position}] → ${deleted}`,
            "delete"
        );


        positionInput.value = "";
    }
);


// ============================================
// SEARCH
// ============================================

searchBtn.addEventListener(
    "click",
    () => {

        const value =
            getValue();


        if (value === null) {

            return;
        }


        const index =
            list.search(value);


        if (index === -1) {

            renderList();


            setStatus(
                `${value} was not found in the list.`
            );


            addLog(
                `SEARCH → ${value} → NOT FOUND`,
                "warning"
            );


            return;
        }


        renderList(index);


        setStatus(
            `${value} found at position ${index}.`
        );


        addLog(
            `SEARCH → ${value} → FOUND AT [${index}]`,
            "success"
        );
    }
);


// ============================================
// REVERSE
// ============================================

reverseBtn.addEventListener(
    "click",
    () => {

        if (list.size < 2) {

            setStatus(
                "At least two nodes are required to reverse the list."
            );

            return;
        }


        list.reverse();


        renderList();


        setStatus(
            "Circular linked list reversed."
        );


        addLog(
            "REVERSE → list reversed",
            "success"
        );
    }
);


// ============================================
// RESET
// ============================================

resetBtn.addEventListener(
    "click",
    () => {

        list.head = null;

        list.size = 0;


        renderList();


        valueInput.value = "";

        positionInput.value = "";


        setStatus(
            "List reset. Enter a value and choose an operation."
        );


        logContent.innerHTML = `
            <div class="log-item muted">
                Waiting for operation...
            </div>
        `;
    }
);


// ============================================
// ENTER KEY SUPPORT
// ============================================

valueInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            insertEndBtn.click();
        }
    }
);


positionInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            insertPositionBtn.click();
        }
    }
);


// ============================================
// INITIAL RENDER
// ============================================

renderList();

updateStats();