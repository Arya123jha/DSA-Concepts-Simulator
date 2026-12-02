// ==========================================
// AVL TREE - avl.js
// ==========================================


// ==========================================
// NODE CLASS
// ==========================================

class AVLNode {

    constructor(value) {

        this.value = value;

        this.left = null;
        this.right = null;

        this.height = 1;

        // Position used by p5.js
        this.x = 0;
        this.y = 0;
    }

}


// ==========================================
// AVL TREE CLASS
// ==========================================

class AVLTree {

    constructor() {

        this.root = null;

    }


    // ======================================
    // GET HEIGHT
    // ======================================

    getHeight(node) {

        if (node === null) {

            return 0;

        }

        return node.height;

    }


    // ======================================
    // UPDATE HEIGHT
    // ======================================

    updateHeight(node) {

        node.height =
            1 +
            Math.max(
                this.getHeight(node.left),
                this.getHeight(node.right)
            );

    }


    // ======================================
    // BALANCE FACTOR
    // ======================================

    getBalanceFactor(node) {

        if (node === null) {

            return 0;

        }

        return (
            this.getHeight(node.left) -
            this.getHeight(node.right)
        );

    }


    // ======================================
    // RIGHT ROTATION
    // LL CASE
    // ======================================

    rightRotate(y) {

        const x = y.left;

        const temporary = x.right;


        // Rotation
        x.right = y;

        y.left = temporary;


        // Update heights
        this.updateHeight(y);

        this.updateHeight(x);


        return x;

    }


    // ======================================
    // LEFT ROTATION
    // RR CASE
    // ======================================

    leftRotate(x) {

        const y = x.right;

        const temporary = y.left;


        // Rotation
        y.left = x;

        x.right = temporary;


        // Update heights
        this.updateHeight(x);

        this.updateHeight(y);


        return y;

    }


    // ======================================
    // INSERT
    // ======================================

    insert(value) {

        const result = this.insertNode(
            this.root,
            value
        );

        if (result.inserted) {

            this.root = result.node;

        }

        return result;

    }


    insertNode(node, value) {

        // ==================================
        // NEW NODE
        // ==================================

        if (node === null) {

            return {
                node: new AVLNode(value),
                inserted: true,
                rotation: null
            };

        }


        // ==================================
        // LEFT SUBTREE
        // ==================================

        if (value < node.value) {

            const result =
                this.insertNode(
                    node.left,
                    value
                );

            node.left = result.node;


            if (!result.inserted) {

                return {
                    node: node,
                    inserted: false,
                    rotation: null
                };

            }

        }


        // ==================================
        // RIGHT SUBTREE
        // ==================================

        else if (value > node.value) {

            const result =
                this.insertNode(
                    node.right,
                    value
                );

            node.right = result.node;


            if (!result.inserted) {

                return {
                    node: node,
                    inserted: false,
                    rotation: null
                };

            }

        }


        // ==================================
        // DUPLICATE
        // ==================================

        else {

            return {
                node: node,
                inserted: false,
                rotation: null
            };

        }


        // ==================================
        // UPDATE HEIGHT
        // ==================================

        this.updateHeight(node);


        // ==================================
        // BALANCE FACTOR
        // ==================================

        const balance =
            this.getBalanceFactor(node);


        // ==================================
        // LL CASE
        // ==================================

        if (
            balance > 1 &&
            value < node.left.value
        ) {

            return {
                node: this.rightRotate(node),
                inserted: true,
                rotation: "LL"
            };

        }


        // ==================================
        // RR CASE
        // ==================================

        if (
            balance < -1 &&
            value > node.right.value
        ) {

            return {
                node: this.leftRotate(node),
                inserted: true,
                rotation: "RR"
            };

        }


        // ==================================
        // LR CASE
        // ==================================

        if (
            balance > 1 &&
            value > node.left.value
        ) {

            node.left =
                this.leftRotate(node.left);

            return {
                node: this.rightRotate(node),
                inserted: true,
                rotation: "LR"
            };

        }


        // ==================================
        // RL CASE
        // ==================================

        if (
            balance < -1 &&
            value < node.right.value
        ) {

            node.right =
                this.rightRotate(node.right);

            return {
                node: this.leftRotate(node),
                inserted: true,
                rotation: "RL"
            };

        }


        return {
            node: node,
            inserted: true,
            rotation: null
        };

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

        if (this.search(value) === null) {

            return false;

        }

        this.root =
            this.deleteNode(
                this.root,
                value
            );

        return true;

    }


    deleteNode(node, value) {

        if (node === null) {

            return null;

        }


        // Search left
        if (value < node.value) {

            node.left =
                this.deleteNode(
                    node.left,
                    value
                );

        }


        // Search right
        else if (value > node.value) {

            node.right =
                this.deleteNode(
                    node.right,
                    value
                );

        }


        // Node found
        else {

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

            node.value =
                successor.value;

            node.right =
                this.deleteNode(
                    node.right,
                    successor.value
                );

        }


        // Update height
        this.updateHeight(node);


        // Balance
        const balance =
            this.getBalanceFactor(node);


        // ==================================
        // LL
        // ==================================

        if (
            balance > 1 &&
            this.getBalanceFactor(node.left) >= 0
        ) {

            return this.rightRotate(node);

        }


        // ==================================
        // LR
        // ==================================

        if (
            balance > 1 &&
            this.getBalanceFactor(node.left) < 0
        ) {

            node.left =
                this.leftRotate(node.left);

            return this.rightRotate(node);

        }


        // ==================================
        // RR
        // ==================================

        if (
            balance < -1 &&
            this.getBalanceFactor(node.right) <= 0
        ) {

            return this.leftRotate(node);

        }


        // ==================================
        // RL
        // ==================================

        if (
            balance < -1 &&
            this.getBalanceFactor(node.right) > 0
        ) {

            node.right =
                this.rightRotate(node.right);

            return this.leftRotate(node);

        }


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

        return (
            1 +
            this.countNodes(node.left) +
            this.countNodes(node.right)
        );

    }


    // ======================================
    // TREE HEIGHT
    // ======================================

    getTreeHeight() {

        return this.getHeight(
            this.root
        );

    }


    // ======================================
    // CLEAR TREE
    // ======================================

    clear() {

        this.root = null;

    }

}


// ==========================================
// CREATE AVL TREE
// ==========================================

const avl = new AVLTree();


// ==========================================
// HIGHLIGHTED NODE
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
// INSERT BUTTON
// ==========================================

document
    .getElementById("insertBtn")
    .addEventListener("click", function () {

        const value =
            getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode = null;


        const result =
            avl.insert(value);


        if (!result.inserted) {

            output.textContent =
                value +
                " already exists.";

        }
        else if (result.rotation !== null) {

            output.textContent =
                value +
                " inserted. " +
                result.rotation +
                " rotation performed.";

        }
        else {

            output.textContent =
                value +
                " inserted successfully.";

        }


        valueInput.value = "";

        updateStatistics();

        redrawTree();

    });


// ==========================================
// DELETE BUTTON
// ==========================================

document
    .getElementById("deleteBtn")
    .addEventListener("click", function () {

        const value =
            getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode = null;


        const deleted =
            avl.delete(value);


        if (deleted) {

            output.textContent =
                value +
                " deleted successfully and AVL tree rebalanced.";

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
// SEARCH BUTTON
// ==========================================

document
    .getElementById("searchBtn")
    .addEventListener("click", function () {

        const value =
            getInputValue();

        if (value === null) {
            return;
        }


        highlightedNode =
            avl.search(value);


        if (highlightedNode !== null) {

            output.textContent =
                value +
                " was found in the AVL tree.";

        }
        else {

            output.textContent =
                value +
                " was not found in the AVL tree.";

        }


        redrawTree();

    });


// ==========================================
// INORDER BUTTON
// ==========================================

document
    .getElementById("inorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            avl.inorder();

        output.textContent =
            "Inorder: " +
            result.join(" → ");

        redrawTree();

    });


// ==========================================
// PREORDER BUTTON
// ==========================================

document
    .getElementById("preorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            avl.preorder();

        output.textContent =
            "Preorder: " +
            result.join(" → ");

        redrawTree();

    });


// ==========================================
// POSTORDER BUTTON
// ==========================================

document
    .getElementById("postorderBtn")
    .addEventListener("click", function () {

        highlightedNode = null;

        const result =
            avl.postorder();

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

        avl.clear();

        highlightedNode = null;

        output.textContent =
            "AVL tree has been reset.";

        updateStatistics();

        redrawTree();

    });


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    nodeCount.textContent =
        avl.getNodeCount();

    treeHeight.textContent =
        avl.getTreeHeight();

}


updateStatistics();