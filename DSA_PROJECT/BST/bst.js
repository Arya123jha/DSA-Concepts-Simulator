// ==========================================
// BINARY SEARCH TREE - bst.js
// ==========================================


// ==========================================
// NODE CLASS
// ==========================================

class Node {

    constructor(value) {

        this.value = value;

        this.left = null;
        this.right = null;

        // Used by p5.js for visualization
        this.x = 0;
        this.y = 0;
    }

}


// ==========================================
// BINARY SEARCH TREE CLASS
// ==========================================

class BinarySearchTree {

    constructor() {

        this.root = null;

    }


    // ======================================
    // INSERT
    // ======================================

    insert(value) {

        const newNode = new Node(value);

        if (this.root === null) {

            this.root = newNode;

            return true;

        }

        return this.insertNode(this.root, newNode);

    }


    insertNode(current, newNode) {

        if (newNode.value < current.value) {

            if (current.left === null) {

                current.left = newNode;

                return true;

            }

            return this.insertNode(
                current.left,
                newNode
            );

        }


        if (newNode.value > current.value) {

            if (current.right === null) {

                current.right = newNode;

                return true;

            }

            return this.insertNode(
                current.right,
                newNode
            );

        }


        // Duplicate
        return false;

    }


    // ======================================
    // SEARCH
    // ======================================

    search(value) {

        return this.searchNode(
            this.root,
            value
        );

    }


    searchNode(node, value) {

        if (node === null) {

            return null;

        }


        if (node.value === value) {

            return node;

        }


        if (value < node.value) {

            return this.searchNode(
                node.left,
                value
            );

        }


        return this.searchNode(
            node.right,
            value
        );

    }


    // ======================================
    // DELETE
    // ======================================

    delete(value) {

        const node = this.search(value);

        if (node === null) {

            return false;

        }

        this.root = this.deleteNode(
            this.root,
            value
        );

        return true;

    }


    deleteNode(node, value) {

        if (node === null) {

            return null;

        }


        if (value < node.value) {

            node.left = this.deleteNode(
                node.left,
                value
            );

            return node;

        }


        if (value > node.value) {

            node.right = this.deleteNode(
                node.right,
                value
            );

            return node;

        }


        // ==================================
        // NODE FOUND
        // ==================================


        // No child
        if (
            node.left === null &&
            node.right === null
        ) {

            return null;

        }


        // Only right child
        if (node.left === null) {

            return node.right;

        }


        // Only left child
        if (node.right === null) {

            return node.left;

        }


        // Two children

        const successor =
            this.findMinimum(node.right);

        node.value = successor.value;

        node.right = this.deleteNode(
            node.right,
            successor.value
        );

        return node;

    }


    // ======================================
    // FIND MINIMUM
    // ======================================

    findMinimum(node) {

        let current = node;

        while (current.left !== null) {

            current = current.left;

        }

        return current;

    }


    // ======================================
    // INORDER
    // ======================================

    inorder() {

        const result = [];

        this.inorderTraversal(
            this.root,
            result
        );

        return result;

    }


    inorderTraversal(node, result) {

        if (node === null) {

            return;

        }

        this.inorderTraversal(
            node.left,
            result
        );

        result.push(node.value);

        this.inorderTraversal(
            node.right,
            result
        );

    }


    // ======================================
    // PREORDER
    // ======================================

    preorder() {

        const result = [];

        this.preorderTraversal(
            this.root,
            result
        );

        return result;

    }


    preorderTraversal(node, result) {

        if (node === null) {

            return;

        }

        result.push(node.value);

        this.preorderTraversal(
            node.left,
            result
        );

        this.preorderTraversal(
            node.right,
            result
        );

    }


    // ======================================
    // POSTORDER
    // ======================================

    postorder() {

        const result = [];

        this.postorderTraversal(
            this.root,
            result
        );

        return result;

    }


    postorderTraversal(node, result) {

        if (node === null) {

            return;

        }

        this.postorderTraversal(
            node.left,
            result
        );

        this.postorderTraversal(
            node.right,
            result
        );

        result.push(node.value);

    }


    // ======================================
    // HEIGHT
    // ======================================

    getHeight() {

        return this.calculateHeight(
            this.root
        );

    }


    calculateHeight(node) {

        if (node === null) {

            return 0;

        }

        const leftHeight =
            this.calculateHeight(node.left);

        const rightHeight =
            this.calculateHeight(node.right);

        return 1 + Math.max(
            leftHeight,
            rightHeight
        );

    }


    // ======================================
    // NODE COUNT
    // ======================================

    getNodeCount() {

        return this.countNodes(
            this.root
        );

    }


    countNodes(node) {

        if (node === null) {

            return 0;

        }

        return 1
            + this.countNodes(node.left)
            + this.countNodes(node.right);

    }


    // ======================================
    // RESET
    // ======================================

    clear() {

        this.root = null;

    }

}


// ==========================================
// CREATE BST
// ==========================================

const bst = new BinarySearchTree();


// ==========================================
// SEARCH HIGHLIGHT
// ==========================================

let highlightedNode = null;


// ==========================================
// DOM ELEMENTS
// ==========================================

const valueInput =
    document.getElementById("nodeValue");

const output =
    document.getElementById("output");

const nodeCount =
    document.getElementById("nodeCount");

const treeHeight =
    document.getElementById("treeHeight");


// ==========================================
// GET INPUT
// ==========================================

function getInputValue() {

    const value =
        Number(valueInput.value);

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
// INSERT
// ==========================================

document
    .getElementById("insertBtn")
    .addEventListener("click", function () {

        const value = getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode = null;

        const inserted =
            bst.insert(value);


        if (inserted) {

            output.textContent =
                value +
                " inserted successfully.";

        }
        else {

            output.textContent =
                value +
                " already exists.";

        }


        valueInput.value = "";

        updateStatistics();

        redrawTree();

    });


// ==========================================
// DELETE
// ==========================================

document
    .getElementById("deleteBtn")
    .addEventListener("click", function () {

        const value = getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode = null;

        const deleted =
            bst.delete(value);


        if (deleted) {

            output.textContent =
                value +
                " deleted successfully.";

        }
        else {

            output.textContent =
                value +
                " was not found.";

        }


        valueInput.value = "";

        updateStatistics();

        redrawTree();

    });


// ==========================================
// SEARCH
// ==========================================

document
    .getElementById("searchBtn")
    .addEventListener("click", function () {

        const value = getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode =
            bst.search(value);


        if (highlightedNode !== null) {

            output.textContent =
                value +
                " was found in the BST.";

        }
        else {

            output.textContent =
                value +
                " was not found in the BST.";

        }


        redrawTree();

    });


// ==========================================
// INORDER
// ==========================================

document
    .getElementById("inorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            bst.inorder();

        output.textContent =
            "Inorder: " +
            result.join(" → ");

        redrawTree();

    });


// ==========================================
// PREORDER
// ==========================================

document
    .getElementById("preorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            bst.preorder();

        output.textContent =
            "Preorder: " +
            result.join(" → ");

        redrawTree();

    });


// ==========================================
// POSTORDER
// ==========================================

document
    .getElementById("postorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            bst.postorder();

        output.textContent =
            "Postorder: " +
            result.join(" → ");

        redrawTree();

    });


// ==========================================
// RESET
// ==========================================

document
    .getElementById("resetBtn")
    .addEventListener("click", function () {

        bst.clear();

        highlightedNode = null;

        output.textContent =
            "BST has been reset.";

        updateStatistics();

        redrawTree();

    });


// ==========================================
// STATISTICS
// ==========================================

function updateStatistics() {

    nodeCount.textContent =
        bst.getNodeCount();

    treeHeight.textContent =
        bst.getHeight();

}


updateStatistics();