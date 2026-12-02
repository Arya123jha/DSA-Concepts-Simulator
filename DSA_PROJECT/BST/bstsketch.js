// ==========================================
// BST p5.js VISUALIZATION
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

    textSize(16);

    redrawTree();

}


// ==========================================
// DRAW
// ==========================================

function draw() {

    background(11, 17, 31);

    if (bst.root === null) {

        drawEmptyMessage();

        return;

    }


    calculatePositions(
        bst.root,
        width / 2,
        60,
        width / 4
    );


    drawConnections(bst.root);

    drawNodes(bst.root);

}


// ==========================================
// CALCULATE POSITIONS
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


    if (node.left !== null) {

        calculatePositions(
            node.left,
            x - horizontalGap,
            y + 85,
            horizontalGap / 2
        );

    }


    if (node.right !== null) {

        calculatePositions(
            node.right,
            x + horizontalGap,
            y + 85,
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


    if (node.left !== null) {

        line(
            node.x,
            node.y,
            node.left.x,
            node.left.y
        );

        drawConnections(node.left);

    }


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


    drawNodes(node.left);


    // ======================================
    // NODE APPEARANCE
    // ======================================

    if (node === highlightedNode) {

        // Highlight ring
        stroke(245, 158, 11);

        strokeWeight(5);

        fill(251, 191, 36);

    }
    else {

        stroke(30, 64, 175);

        strokeWeight(2);

        fill(37, 99, 235);

    }


    ellipse(
        node.x,
        node.y,
        48,
        48
    );


    // ======================================
    // NODE VALUE
    // ======================================

    fill(255);

    noStroke();

    text(
        node.value,
        node.x,
        node.y
    );


    drawNodes(node.right);

}


// ==========================================
// EMPTY TREE
// ==========================================

function drawEmptyMessage() {

    fill(100, 116, 139);

    noStroke();

    textSize(18);

    text(
        "BST is empty",
        width / 2,
        height / 2
    );

    textSize(16);

}


// ==========================================
// REDRAW
// ==========================================

function redrawTree() {

    redraw();

}


// ==========================================
// RESPONSIVE CANVAS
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