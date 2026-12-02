// ==========================================
// STACK - p5.js VISUALIZATION
// ==========================================


let canvas;



// ==========================================
// SETUP
// ==========================================

function setup() {

    const container =
        document.getElementById(
            "canvas-container"
        );


    canvas = createCanvas(
        container.clientWidth,
        container.clientHeight
    );


    canvas.parent(
        "canvas-container"
    );


    textAlign(
        CENTER,
        CENTER
    );


    textSize(15);


    noLoop();

}



// ==========================================
// DRAW
// ==========================================

function draw() {

    background(
        11,
        17,
        31
    );


    if (
        stackDS.isEmpty()
    ) {

        drawEmptyMessage();

        return;

    }


    drawStack();

}



// ==========================================
// DRAW STACK
// ==========================================

function drawStack() {

    const items =
        stackDS.items;


    const capacity =
        stackDS.capacity;


    // Limit visual size so
    // it fits nicely on screen

    const visualCapacity =
        Math.min(
            capacity,
            8
        );


    const boxWidth =
        130;


    const boxHeight =
        48;


    const gap =
        6;


    const totalHeight =
        visualCapacity *
        boxHeight +
        (visualCapacity - 1) *
        gap;


    const startY =
        (height - totalHeight) / 2 +
        boxHeight / 2;


    const centerX =
        width / 2;



    // ======================================
    // TITLE
    // ======================================

    fill(
        30,
        41,
        59
    );


    noStroke();


    textSize(17);


    text(
        "Stack",
        centerX,
        30
    );



    // ======================================
    // DRAW STACK FROM BOTTOM TO TOP
    // ======================================

    for (
        let i = 0;
        i < visualCapacity;
        i++
    ) {

        /*
            Visual order:

            Top
             ↓
            newest element

            ...

            Bottom
        */


        const visualIndex =
            visualCapacity -
            1 -
            i;


        const x =
            centerX;


        const y =
            startY +
            i *
            (boxHeight + gap);



        // ==================================
        // MAP DATA INDEX
        // ==================================

        const dataIndex =
            visualIndex;


        // ==================================
        // EMPTY SLOT
        // ==================================

        if (
            dataIndex >= items.length
        ) {

            fill(
                241,
                245,
                249
            );


            stroke(
                203,
                213,
                225
            );


            strokeWeight(2);


            rectMode(
                CENTER
            );


            rect(
                x,
                y,
                boxWidth,
                boxHeight,
                6
            );


            fill(
                148,
                163,
                184
            );


            noStroke();


            textSize(11);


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

        if (
            dataIndex ===
            highlightedIndex
        ) {

            fill(
                251,
                191,
                36
            );


            stroke(
                245,
                158,
                11
            );


            strokeWeight(4);

        }
        else {

            fill(
                37,
                99,
                235
            );


            stroke(
                30,
                64,
                175
            );


            strokeWeight(2);

        }



        // ==================================
        // STACK ELEMENT
        // ==================================

        rectMode(
            CENTER
        );


        rect(
            x,
            y,
            boxWidth,
            boxHeight,
            6
        );



        // ==================================
        // VALUE
        // ==================================

        fill(255);

        noStroke();

        textSize(17);


        text(
            items[dataIndex],
            x,
            y
        );



        // ==================================
        // INDEX
        // ==================================

        fill(
            219,
            234,
            254
        );


        textSize(9);


        text(
            "Index: " +
            dataIndex,
            x + 48,
            y
        );

    }



    // ======================================
    // TOP INDICATOR
    // ======================================

    if (
        items.length > 0
    ) {

        const topVisualIndex =
            visualCapacity -
            items.length;


        const topY =
            startY +
            topVisualIndex *
            (boxHeight + gap);


        fill(
            30,
            64,
            175
        );


        noStroke();


        textSize(13);


        text(
            "TOP →",
            centerX - 100,
            topY
        );

    }



    // ======================================
    // BOTTOM LABEL
    // ======================================

    const bottomY =
        startY +
        (visualCapacity - 1) *
        (boxHeight + gap);


    fill(
        100,
        116,
        139
    );


    noStroke();


    textSize(12);


    text(
        "BOTTOM",
        centerX,
        bottomY + 35
    );



    // ======================================
    // LIFO LABEL
    // ======================================

    fill(
        100,
        116,
        139
    );


    textSize(14);


    text(
        "LIFO: Last In, First Out",
        centerX,
        height - 25
    );

}



// ==========================================
// EMPTY STACK
// ==========================================

function drawEmptyMessage() {

    fill(
        100,
        116,
        139
    );


    noStroke();


    textSize(20);


    text(
        "Stack is empty",
        width / 2,
        height / 2 - 25
    );


    fill(
        148,
        163,
        184
    );


    textSize(14);


    text(
        "Push a value to begin",
        width / 2,
        height / 2 + 10
    );


    text(
        "LIFO: Last In, First Out",
        width / 2,
        height / 2 + 45
    );

}



// ==========================================
// REDRAW STACK
// ==========================================

function redrawStack() {

    if (
        typeof redraw === "function"
    ) {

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


    resizeCanvas(
        container.clientWidth,
        container.clientHeight
    );


    redrawStack();

}