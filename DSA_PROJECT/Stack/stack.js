// ==========================================
// STACK - stack.js
// ==========================================


class Stack {

    constructor(capacity) {

        this.capacity = capacity;

        this.items = [];

    }


    // ======================================
    // PUSH
    // ======================================

    push(value) {

        if (this.isFull()) {

            return false;

        }

        this.items.push(value);

        return true;

    }


    // ======================================
    // POP
    // ======================================

    pop() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items.pop();

    }


    // ======================================
    // PEEK
    // ======================================

    peek() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items[
            this.items.length - 1
        ];

    }


    // ======================================
    // SEARCH
    // ======================================

    search(value) {

        for (
            let i = this.items.length - 1;
            i >= 0;
            i--
        ) {

            if (
                this.items[i] === value
            ) {

                return i;

            }

        }

        return -1;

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


    // ======================================
    // GET TOP
    // ======================================

    top() {

        if (this.isEmpty()) {

            return null;

        }

        return this.items[
            this.items.length - 1
        ];

    }

}



// ==========================================
// CREATE STACK
// ==========================================

let stackDS =
    new Stack(5);



// ==========================================
// SEARCH HIGHLIGHT
// ==========================================

let highlightedIndex = -1;



// ==========================================
// DOM ELEMENTS
// ==========================================

const valueInput =
    document.getElementById(
        "stackValue"
    );


const capacityInput =
    document.getElementById(
        "capacity"
    );


const output =
    document.getElementById(
        "output"
    );


const stackSize =
    document.getElementById(
        "stackSize"
    );


const stackCapacity =
    document.getElementById(
        "stackCapacity"
    );


const topValue =
    document.getElementById(
        "topValue"
    );


const stackStatus =
    document.getElementById(
        "stackStatus"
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


    item.textContent =
        message;


    history.prepend(
        item
    );


    // Keep latest 10 operations

    while (
        history.children.length > 10
    ) {

        history.removeChild(
            history.lastChild
        );

    }

}



// ==========================================
// GET INPUT VALUE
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

    stackSize.textContent =
        stackDS.size();


    stackCapacity.textContent =
        stackDS.capacity;


    const top =
        stackDS.top();


    topValue.textContent =
        top === null
            ? "-"
            : top;


    if (
        stackDS.isEmpty()
    ) {

        stackStatus.textContent =
            "Empty";

    }
    else if (
        stackDS.isFull()
    ) {

        stackStatus.textContent =
            "Full";

    }
    else {

        stackStatus.textContent =
            "Active";

    }

}



// ==========================================
// PUSH
// ==========================================

document
    .getElementById("pushBtn")
    .addEventListener(
        "click",
        function () {

            const value =
                getInputValue();


            if (value === null) {

                return;

            }


            highlightedIndex = -1;


            // Stack Overflow

            if (
                stackDS.isFull()
            ) {

                output.textContent =
                    "Stack Overflow! The stack is full.";


                addHistory(
                    "Push " +
                    value +
                    " → Overflow"
                );


                redrawStack();

                return;

            }


            stackDS.push(value);


            output.textContent =
                value +
                " pushed onto the stack.";


            addHistory(
                "Push " +
                value
            );


            valueInput.value = "";


            updateStatistics();

            redrawStack();

        }
    );



// ==========================================
// POP
// ==========================================

document
    .getElementById("popBtn")
    .addEventListener(
        "click",
        function () {

            highlightedIndex = -1;


            // Stack Underflow

            if (
                stackDS.isEmpty()
            ) {

                output.textContent =
                    "Stack Underflow! The stack is empty.";


                addHistory(
                    "Pop → Underflow"
                );


                redrawStack();

                return;

            }


            const value =
                stackDS.pop();


            output.textContent =
                value +
                " popped from the stack.";


            addHistory(
                "Pop → " +
                value
            );


            updateStatistics();

            redrawStack();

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
                stackDS.peek();


            if (
                value === null
            ) {

                output.textContent =
                    "Stack is empty. Nothing to peek.";


                addHistory(
                    "Peek → Empty"
                );

            }
            else {

                output.textContent =
                    "Top element is " +
                    value +
                    ".";


                addHistory(
                    "Peek → " +
                    value
                );

            }


            redrawStack();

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
                stackDS.search(
                    value
                );


            if (
                index !== -1
            ) {

                highlightedIndex =
                    index;


                output.textContent =
                    value +
                    " was found in the stack.";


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
                    " was not found in the stack.";


                addHistory(
                    "Search " +
                    value +
                    " → Not Found"
                );

            }


            redrawStack();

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
                stackDS.isEmpty()
            ) {

                output.textContent =
                    "Stack is empty.";


                addHistory(
                    "Display → Empty"
                );

            }
            else {

                const values =
                    stackDS.display();


                output.textContent =
                    "Stack (Bottom → Top): " +
                    values.join(" → ");


                addHistory(
                    "Display → " +
                    values.join(" → ")
                );

            }


            redrawStack();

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

            stackDS.clear();


            highlightedIndex = -1;


            output.textContent =
                "Stack has been reset.";


            addHistory(
                "Reset stack"
            );


            updateStatistics();

            redrawStack();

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


        stackDS.setCapacity(
            capacity
        );


        output.textContent =
            "Stack capacity changed to " +
            capacity +
            ".";


        addHistory(
            "Capacity → " +
            capacity
        );


        updateStatistics();

        redrawStack();

    }
);



// ==========================================
// INITIAL UPDATE
// ==========================================

updateStatistics();