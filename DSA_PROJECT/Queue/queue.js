// ==========================================
// QUEUE - queue.js
// ==========================================


class Queue {

    constructor(capacity) {

        this.capacity = capacity;

        this.items = [];

    }


    // ======================================
    // ENQUEUE
    // ======================================

    enqueue(value) {

        if (this.isFull()) {

            return false;

        }

        this.items.push(value);

        return true;

    }


    // ======================================
    // DEQUEUE
    // ======================================

    dequeue() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items.shift();

    }


    // ======================================
    // PEEK
    // ======================================

    peek() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items[0];

    }


    // ======================================
    // SEARCH
    // ======================================

    search(value) {

        for (
            let i = 0;
            i < this.items.length;
            i++
        ) {

            if (this.items[i] === value) {

                return i;

            }

        }

        return -1;

    }


    // ======================================
    // FRONT
    // ======================================

    front() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items[0];

    }


    // ======================================
    // REAR
    // ======================================

    rear() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items[
            this.items.length - 1
        ];

    }


    // ======================================
    // SIZE
    // ======================================

    size() {

        return this.items.length;

    }


    // ======================================
    // IS EMPTY
    // ======================================

    isEmpty() {

        return this.items.length === 0;

    }


    // ======================================
    // IS FULL
    // ======================================

    isFull() {

        return (
            this.items.length >=
            this.capacity
        );

    }


    // ======================================
    // DISPLAY
    // ======================================

    display() {

        return [...this.items];

    }


    // ======================================
    // CLEAR
    // ======================================

    clear() {

        this.items = [];

    }


    // ======================================
    // CHANGE CAPACITY
    // ======================================

    setCapacity(newCapacity) {

        this.capacity = newCapacity;


        if (
            this.items.length >
            newCapacity
        ) {

            this.items =
                this.items.slice(
                    0,
                    newCapacity
                );

        }

    }

}



// ==========================================
// CREATE QUEUE
// ==========================================

let queueDS = new Queue(5);


// ==========================================
// SEARCH HIGHLIGHT
// ==========================================

let highlightedIndex = -1;


// ==========================================
// DOM ELEMENTS
// ==========================================

const valueInput =
    document.getElementById(
        "queueValue"
    );


const capacityInput =
    document.getElementById(
        "capacity"
    );


const output =
    document.getElementById(
        "output"
    );


const queueSize =
    document.getElementById(
        "queueSize"
    );


const queueCapacity =
    document.getElementById(
        "queueCapacity"
    );


const frontValue =
    document.getElementById(
        "frontValue"
    );


const rearValue =
    document.getElementById(
        "rearValue"
    );


const history =
    document.getElementById(
        "history"
    );



// ==========================================
// OPERATION HISTORY
// ==========================================

function addHistory(message) {

    const emptyMessage =
        history.querySelector(
            ".history-empty"
        );


    if (emptyMessage) {

        emptyMessage.remove();

    }


    const item =
        document.createElement(
            "p"
        );


    item.textContent = message;


    history.prepend(item);


    // Keep only latest 10 operations

    while (
        history.children.length > 10
    ) {

        history.removeChild(
            history.lastChild
        );

    }

}



// ==========================================
// GET INPUT
// ==========================================

function getInputValue() {

    const value =
        Number(
            valueInput.value
        );


    if (
        valueInput.value.trim() === "" ||
        !Number.isInteger(value)
    ) {

        output.textContent =
            "Please enter a valid integer.";

        return null;

    }


    return value;

}



// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    queueSize.textContent =
        queueDS.size();


    queueCapacity.textContent =
        queueDS.capacity;


    const front =
        queueDS.front();


    const rear =
        queueDS.rear();


    frontValue.textContent =
        front === null
            ? "-"
            : front;


    rearValue.textContent =
        rear === null
            ? "-"
            : rear;

}



// ==========================================
// ENQUEUE
// ==========================================

document
    .getElementById("enqueueBtn")
    .addEventListener(
        "click",
        function () {

            const value =
                getInputValue();


            if (value === null) {

                return;

            }


            highlightedIndex = -1;


            // Overflow

            if (
                queueDS.isFull()
            ) {

                output.textContent =
                    "Queue Overflow! The queue is full.";


                addHistory(
                    "Enqueue " +
                    value +
                    " → Overflow"
                );


                redrawQueue();

                return;

            }


            queueDS.enqueue(value);


            output.textContent =
                value +
                " enqueued into the queue.";


            addHistory(
                "Enqueue " +
                value
            );


            valueInput.value = "";


            updateStatistics();

            redrawQueue();

        }
    );



// ==========================================
// DEQUEUE
// ==========================================

document
    .getElementById("dequeueBtn")
    .addEventListener(
        "click",
        function () {

            highlightedIndex = -1;


            // Underflow

            if (
                queueDS.isEmpty()
            ) {

                output.textContent =
                    "Queue Underflow! The queue is empty.";


                addHistory(
                    "Dequeue → Underflow"
                );


                redrawQueue();

                return;

            }


            const value =
                queueDS.dequeue();


            output.textContent =
                value +
                " dequeued from the queue.";


            addHistory(
                "Dequeue → " +
                value
            );


            updateStatistics();

            redrawQueue();

        }
    );



// ==========================================
// PEEK
// ==========================================

document
    .getElementById("peekBtn")
    .addEventListener(
        "click",
        function () {

            highlightedIndex = -1;


            const value =
                queueDS.peek();


            if (value === null) {

                output.textContent =
                    "Queue is empty. Nothing to peek.";


                addHistory(
                    "Peek → Empty"
                );

            }
            else {

                output.textContent =
                    "Front element is " +
                    value +
                    ".";


                addHistory(
                    "Peek → " +
                    value
                );

            }


            redrawQueue();

        }
    );



// ==========================================
// SEARCH
// ==========================================

document
    .getElementById("searchBtn")
    .addEventListener(
        "click",
        function () {

            const value =
                getInputValue();


            if (value === null) {

                return;

            }


            const index =
                queueDS.search(
                    value
                );


            if (index !== -1) {

                highlightedIndex =
                    index;


                output.textContent =
                    value +
                    " was found in the queue.";


                addHistory(
                    "Search " +
                    value +
                    " → Found"
                );

            }
            else {

                highlightedIndex =
                    -1;


                output.textContent =
                    value +
                    " was not found in the queue.";


                addHistory(
                    "Search " +
                    value +
                    " → Not Found"
                );

            }


            redrawQueue();

        }
    );



// ==========================================
// DISPLAY
// ==========================================

document
    .getElementById("displayBtn")
    .addEventListener(
        "click",
        function () {

            highlightedIndex = -1;


            if (
                queueDS.isEmpty()
            ) {

                output.textContent =
                    "Queue is empty.";


                addHistory(
                    "Display → Empty"
                );

            }
            else {

                const values =
                    queueDS.display();


                output.textContent =
                    "Queue (Front → Rear): " +
                    values.join(" → ");


                addHistory(
                    "Display → " +
                    values.join(" → ")
                );

            }


            redrawQueue();

        }
    );



// ==========================================
// RESET
// ==========================================

document
    .getElementById("resetBtn")
    .addEventListener(
        "click",
        function () {

            queueDS.clear();


            highlightedIndex = -1;


            output.textContent =
                "Queue has been reset.";


            addHistory(
                "Reset queue"
            );


            updateStatistics();

            redrawQueue();

        }
    );



// ==========================================
// CAPACITY CHANGE
// ==========================================

capacityInput.addEventListener(
    "change",
    function () {

        let capacity =
            Number(
                capacityInput.value
            );


        if (
            !Number.isInteger(capacity) ||
            capacity < 1
        ) {

            capacity = 5;

            capacityInput.value = 5;

        }


        queueDS.setCapacity(
            capacity
        );


        output.textContent =
            "Queue capacity changed to " +
            capacity +
            ".";


        addHistory(
            "Capacity → " +
            capacity
        );


        updateStatistics();

        redrawQueue();

    }
);



// ==========================================
// INITIAL UPDATE
// ==========================================

updateStatistics();