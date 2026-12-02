// ==========================================
// AVL TREE - p5.js VISUALIZATION
// ==========================================

let canvas;


// ==========================================
// SETUP
// ==========================================

function setup() {

    const container =
        document.getElementById("canvas-container");

    canvas = createCanvas(
        container.clientWidth,
        container.clientHeight
    );

    canvas.parent("canvas-container");

    textAlign(CENTER, CENTER);

    textSize(15);

    redrawTree();

}


// ==========================================
// DRAW
// ==========================================

function draw() {

    background(11, 17, 31);


    // Empty tree

    if (avl.root === null) {

        drawEmptyMessage();

        return;

    }


    // Calculate positions

    calculatePositions(
        avl.root,
        width / 2,
        70,
        width / 4
    );


    // Draw branches first

    drawConnections(avl.root);


    // Draw nodes

    drawNodes(avl.root);

}


// ==========================================
// CALCULATE NODE POSITIONS
// ==========================================

function calculatePositions(
    node,
    x,
    y,
    horizontalGap
) {

    if (node === null) {

        return;

    }


    node.x = x;

    node.y = y;


    // Left child

    if (node.left !== null) {

        calculatePositions(
            node.left,
            x - horizontalGap,
            y + 95,
            horizontalGap / 2
        );

    }


    // Right child

    if (node.right !== null) {

        calculatePositions(
            node.right,
            x + horizontalGap,
            y + 95,
            horizontalGap / 2
        );

    }

}


// ==========================================
// DRAW CONNECTIONS
// ==========================================

function drawConnections(node) {

    if (node === null) {

        return;

    }


    stroke(100, 116, 139);

    strokeWeight(2);


    // Left branch

    if (node.left !== null) {

        line(
            node.x,
            node.y,
            node.left.x,
            node.left.y
        );

        drawConnections(node.left);

    }


    // Right branch

    if (node.right !== null) {

        line(
            node.x,
            node.y,
            node.right.x,
            node.right.y
        );

        drawConnections(node.right);

    }

}


// ==========================================
// DRAW NODES
// ==========================================

function drawNodes(node) {

    if (node === null) {

        return;

    }


    // Left subtree

    drawNodes(node.left);


    // ======================================
    // NODE COLOR
    // ======================================

    if (node === highlightedNode) {

        // Highlight searched node

        stroke(245, 158, 11);

        strokeWeight(5);

        fill(251, 191, 36);

    }
    else {

        stroke(30, 64, 175);

        strokeWeight(2);

        fill(37, 99, 235);

    }


    // ======================================
    // NODE
    // ======================================

    ellipse(
        node.x,
        node.y,
        48,
        48
    );


    // ======================================
    // VALUE
    // ======================================

    fill(255);

    noStroke();

    text(
        node.value,
        node.x,
        node.y
    );


    // ======================================
    // BALANCE FACTOR
    // ======================================

    const balance =
        avl.getBalanceFactor(node);


    fill(30, 41, 59);

    textSize(12);

    text(
        "BF: " + balance,
        node.x,
        node.y + 34
    );


    textSize(15);


    // Right subtree

    drawNodes(node.right);

}


// ==========================================
// EMPTY TREE MESSAGE
// ==========================================

function drawEmptyMessage() {

    fill(100, 116, 139);

    noStroke();

    textSize(18);

    text(
        "AVL Tree is empty",
        width / 2,
        height / 2
    );

    textSize(15);

}


// ==========================================
// REDRAW TREE
// ==========================================

function redrawTree() {

    if (typeof redraw === "function") {

        redraw();

    }

}


// ==========================================
// RESIZE CANVAS
// ==========================================

function windowResized() {

    const container =
        document.getElementById("canvas-container");

    resizeCanvas(
        container.clientWidth,
        container.clientHeight
    );

    redrawTree();

}