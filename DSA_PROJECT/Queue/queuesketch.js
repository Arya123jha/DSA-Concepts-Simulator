// ==========================================
// QUEUE - p5.js VISUALIZATION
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

    textFont("Arial");

    redrawQueue();
}


// ==========================================
// DRAW
// ==========================================

function draw() {

    background(11, 17, 31);

    if (!queueDS || queueDS.isEmpty()) {

        drawEmptyMessage();

        return;
    }

    drawQueue();
}


// ==========================================
// DRAW QUEUE
// ==========================================

function drawQueue() {

    const items = queueDS.items;

    const capacity = queueDS.capacity;

    // Show maximum 8 boxes
    const visualCount = Math.min(capacity, 8);

    const boxWidth = 95;
    const boxHeight = 70;
    const gap = 10;

    const totalWidth =
        visualCount * boxWidth +
        (visualCount - 1) * gap;

    const startX =
        (width - totalWidth) / 2 +
        boxWidth / 2;

    const centerY = height / 2;


    // ======================================
    // TITLE
    // ======================================

    fill(30, 41, 59);
    noStroke();

    textSize(17);

    text(
        "Queue",
        width / 2,
        35
    );


    // ======================================
    // DRAW QUEUE BOXES
    // ======================================

    for (let i = 0; i < visualCount; i++) {

        const x =
            startX +
            i * (boxWidth + gap);

        const y = centerY;


        // ==================================
        // EMPTY SLOT
        // ==================================

        if (i >= items.length) {

            fill(241, 245, 249);

            stroke(203, 213, 225);

            strokeWeight(2);

            rectMode(CENTER);

            rect(
                x,
                y,
                boxWidth,
                boxHeight,
                8
            );

            fill(148, 163, 184);

            noStroke();

            textSize(12);

            text(
                "Empty",
                x,
                y
            );

            continue;
        }


        // ==================================
        // SEARCH HIGHLIGHT
        // ==================================

        if (i === highlightedIndex) {

            fill(251, 191, 36);

            stroke(245, 158, 11);

            strokeWeight(4);

        } else {

            fill(37, 99, 235);

            stroke(30, 64, 175);

            strokeWeight(2);
        }


        // ==================================
        // QUEUE ELEMENT
        // ==================================

        rectMode(CENTER);

        rect(
            x,
            y,
            boxWidth,
            boxHeight,
            8
        );


        // ==================================
        // VALUE
        // ==================================

        fill(255);

        noStroke();

        textSize(20);

        text(
            String(items[i]),
            x,
            y - 7
        );


        // ==================================
        // INDEX
        // ==================================

        fill(219, 234, 254);

        textSize(10);

        text(
            "Index: " + i,
            x,
            y + 22
        );
    }


    // ======================================
    // FRONT INDICATOR
    // ======================================

    const frontX = startX;

    fill(30, 64, 175);

    noStroke();

    textSize(14);

    text(
        "FRONT ↓",
        frontX,
        centerY - 65
    );


    // ======================================
    // REAR INDICATOR
    // ======================================

    const rearIndex =
        Math.max(0, items.length - 1);

    const rearX =
        startX +
        rearIndex * (boxWidth + gap);

    fill(30, 64, 175);

    text(
        "↑ REAR",
        rearX,
        centerY + 65
    );


    // ======================================
    // ARROWS
    // ======================================

    if (items.length > 1) {

        stroke(100, 116, 139);

        strokeWeight(2);

        for (
            let i = 0;
            i < items.length - 1;
            i++
        ) {

            const arrowStart =
                startX +
                i * (boxWidth + gap) +
                boxWidth / 2;

            const arrowEnd =
                arrowStart + gap;

            line(
                arrowStart,
                centerY,
                arrowEnd,
                centerY
            );

            // Arrow head
            line(
                arrowEnd,
                centerY,
                arrowEnd - 5,
                centerY - 4
            );

            line(
                arrowEnd,
                centerY,
                arrowEnd - 5,
                centerY + 4
            );
        }
    }


    // ======================================
    // FIFO LABEL
    // ======================================

    fill(100, 116, 139);

    noStroke();

    textSize(14);

    text(
        "FIFO: First In, First Out",
        width / 2,
        height - 25
    );
}


// ==========================================
// EMPTY QUEUE
// ==========================================

function drawEmptyMessage() {

    fill(100, 116, 139);

    noStroke();

    textSize(20);

    text(
        "Queue is empty",
        width / 2,
        height / 2 - 20
    );

    fill(148, 163, 184);

    textSize(14);

    text(
        "Enqueue a value to begin",
        width / 2,
        height / 2 + 15
    );

    text(
        "FIFO: First In, First Out",
        width / 2,
        height / 2 + 55
    );
}


// ==========================================
// REDRAW QUEUE
// ==========================================

function redrawQueue() {

    if (typeof redraw === "function") {

        redraw();

    }
}


// ==========================================
// RESIZE CANVAS
// ==========================================

function windowResized() {

    const container =
        document.getElementById(
            "canvas-container"
        );

    if (!container) {
        return;
    }

    resizeCanvas(
        container.clientWidth,
        container.clientHeight
    );

    redrawQueue();
}