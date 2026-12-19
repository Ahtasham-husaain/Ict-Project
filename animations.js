/* =========================================
   AQUAWORLD - BUBBLE ANIMATIONS
========================================= */

const bubblesContainer = document.getElementById("bubbles");
const creatureModal = document.getElementById("creatureModal");


/* =========================================
   BACKGROUND BUBBLES
========================================= */

function createBubble() {

    const bubble = document.createElement("div");

    bubble.className = "bubble background-bubble";

    const size = Math.random() * 15 + 5;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "%";

    bubble.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    bubblesContainer.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 14000);
}


/* =========================================
   CONTINUOUS BACKGROUND EFFECT
========================================= */

setInterval(createBubble, 350);


/* =========================================
   INSPECTION BUBBLES
========================================= */

function createInspectionBubbles() {

    for (let i = 0; i < 25; i++) {

        setTimeout(() => {

            if (!creatureModal.classList.contains("active")) {
                return;
            }

            const bubble = document.createElement("div");

            bubble.className = "bubble inspection-bubble";

            const size = Math.random() * 20 + 7;

            bubble.style.width = size + "px";
            bubble.style.height = size + "px";

            bubble.style.left = Math.random() * 95 + "%";
            bubble.style.bottom = "0px";

            bubble.style.animationDuration =
                (Math.random() * 3 + 3) + "s";

            creatureModal.appendChild(bubble);

            setTimeout(() => {
                bubble.remove();
            }, 6500);

        }, i * 100);

    }

}