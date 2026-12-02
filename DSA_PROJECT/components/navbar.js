/* =====================================================
   DSA VISUALIZER NAVIGATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.getElementById("navbar");

    const frame = document.getElementById("visualizer-frame");

    const homeScreen = document.getElementById("home-screen");


    /* =================================================
       CREATE NAVBAR
    ================================================= */

    navbar.innerHTML = `

        <header class="topbar">


            <!-- =========================================
                 LOGO
            ========================================== -->

            <a
                href="#"
                class="brand"
                id="brand-home"
            >

                <span class="brand-main">
                    DSA
                </span>

                <span class="brand-slash">
                    //
                </span>

                <span class="brand-sub">
                    VISUALIZER
                </span>

            </a>


            <!-- =========================================
                 NAVIGATION
            ========================================== -->

            <nav class="navigation">


                <!-- TREE -->

                <div class="nav-item">

                    <button
                        class="nav-button tree-button"
                    >

                        TREE

                        <span class="arrow">
                            ▾
                        </span>

                    </button>


                    <div class="dropdown">


                        <a
                            href="#"
                            data-page="BST/bst.html"
                            data-name="Binary Search Tree"
                            data-color="bst"
                        >

                            <span class="menu-dot bst-dot"></span>

                            Binary Search Tree

                        </a>


                        <a
                            href="#"
                            data-page="AVL/avl.html"
                            data-name="AVL Tree"
                            data-color="avl"
                        >

                            <span class="menu-dot avl-dot"></span>

                            AVL Tree

                        </a>


                    </div>

                </div>


                <!-- LINKED LIST -->

                <div class="nav-item">

                    <button
                        class="nav-button linked-button"
                    >

                        LINKED LIST

                        <span class="arrow">
                            ▾
                        </span>

                    </button>


                    <div class="dropdown">


                        <a
                            href="#"
                            data-page="SinglyLinkedList/singly.html"
                            data-name="Singly Linked List"
                            data-color="singly"
                        >

                            <span class="menu-dot singly-dot"></span>

                            Singly Linked List

                        </a>


                        <a
                            href="#"
                            data-page="DoublyLinkedList/doubly.html"
                            data-name="Doubly Linked List"
                            data-color="doubly"
                        >

                            <span class="menu-dot doubly-dot"></span>

                            Doubly Linked List

                        </a>


                        <a
                            href="#"
                            data-page="CircularLinkedList/circular.html"
                            data-name="Circular Linked List"
                            data-color="circular"
                        >

                            <span class="menu-dot circular-dot"></span>

                            Circular Linked List

                        </a>


                        <a
                            href="#"
                            data-page="StaticList/static.html"
                            data-name="Static List"
                            data-color="static"
                        >

                            <span class="menu-dot static-dot"></span>

                            Static List

                        </a>


                    </div>

                </div>


                <!-- QUEUE -->

                <a
                    href="#"
                    class="nav-button queue-link"
                    data-page="Queue/queue.html"
                    data-name="Queue"
                    data-color="queue"
                >
                    QUEUE
                </a>


                <!-- STACK -->

                <a
                    href="#"
                    class="nav-button stack-link"
                    data-page="Stack/stack.html"
                    data-name="Stack"
                    data-color="stack"
                >
                    STACK
                </a>


            </nav>


            <!-- =========================================
                 RIGHT SIDE
            ========================================== -->

            <div class="nav-right">

                <span class="status-dot"></span>

                <span class="status-text">
                    VISUAL MODE
                </span>


                <a
                    href="#"
                    class="home-button"
                    id="home-button"
                >
                    HOME
                </a>

            </div>


        </header>

    `;


    /* =================================================
       GET ALL PAGE LINKS
    ================================================= */

    const pageLinks =
        document.querySelectorAll("[data-page]");


    /* =================================================
       LOAD PAGE
    ================================================= */

    function loadPage(page, name) {

        /*
         * Hide home screen
         */

        homeScreen.style.display = "none";


        /*
         * Show iframe
         */

        frame.style.display = "block";


        /*
         * Load selected visualizer
         */

        frame.src = page;


        /*
         * Update browser URL without
         * actually leaving the application.
         */

        const newURL =
            `${window.location.pathname}?page=${encodeURIComponent(name)}`;

        window.history.pushState(
            { page: page },
            "",
            newURL
        );

    }


    /* =================================================
       CLICK EVENTS
    ================================================= */

    pageLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();


            const page =
                link.getAttribute("data-page");

            const name =
                link.getAttribute("data-name");


            loadPage(page, name);

        });

    });


    /* =================================================
       HOME
    ================================================= */

    function goHome(event) {

        if (event) {
            event.preventDefault();
        }


        /*
         * Hide visualizer
         */

        frame.style.display = "none";


        /*
         * Stop currently loaded page
         */

        frame.src = "";


        /*
         * Show home screen
         */

        homeScreen.style.display = "flex";


        /*
         * Update URL
         */

        window.history.pushState(
            {},
            "",
            window.location.pathname
        );

    }


    document
        .getElementById("home-button")
        .addEventListener("click", goHome);


    document
        .getElementById("brand-home")
        .addEventListener("click", goHome);


    /* =================================================
       BROWSER BACK / FORWARD
    ================================================= */

    window.addEventListener("popstate", event => {

        if (event.state && event.state.page) {

            frame.style.display = "block";

            homeScreen.style.display = "none";

            frame.src = event.state.page;

        } else {

            frame.src = "";

            frame.style.display = "none";

            homeScreen.style.display = "flex";

        }

    });

});