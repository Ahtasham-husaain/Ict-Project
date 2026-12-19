/* =========================================
   AQUAWORLD - COMPLETE JAVASCRIPT
   Premium Creature Encyclopedia
========================================= */


/* =========================================
   1. HTML ELEMENTS
========================================= */

const creatureGrid = document.getElementById("creatureGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resultCount = document.getElementById("resultCount");

const modal = document.getElementById("creatureModal");
const closeModal = document.getElementById("closeModal");

const modalImage = document.getElementById("modalImage");


/* =========================================
   2. IMAGE FALLBACK
========================================= */

const fallbackImage =
    "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=640";


/* =========================================
   3. ADD CATEGORIES TO FILTER
========================================= */

Object.keys(creatureGroups).forEach(category => {

    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);

});


/* =========================================
   4. DISPLAY CREATURE CARDS
========================================= */

function displayCreatures(creatures) {

    creatureGrid.innerHTML = "";

    resultCount.textContent =
        `Showing ${creatures.length} marine creatures`;

    if (creatures.length === 0) {

        creatureGrid.innerHTML =
            "<p>No marine creatures found. Try another search.</p>";

        return;
    }


    creatures.forEach(creature => {

        const card = document.createElement("div");

        card.className = "creature-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute(
            "aria-label",
            `Inspect ${creature.name}`
        );


        // CREATURE IMAGE

        const img = document.createElement("img");

        img.src = creature.image || fallbackImage;
        img.alt = creature.name;
        img.loading = "lazy";

        img.onerror = () => {

            img.onerror = null;
            img.src = fallbackImage;

        };


        // CARD INFORMATION

        const info = document.createElement("div");

        info.className = "card-info";


        // CATEGORY

        const category = document.createElement("span");

        category.textContent = creature.category;


        // NAME

        const heading = document.createElement("h3");

        heading.textContent = creature.name;


        // SCIENTIFIC NAME

        const scientific = document.createElement("p");

        scientific.className = "scientific-name";

        scientific.textContent =
            creature.scientific || "Scientific name unavailable";


        // DESCRIPTION

        const description = document.createElement("p");

        description.textContent = creature.description;


        // INSPECT BUTTON TEXT

        const inspect = document.createElement("div");

        inspect.className = "inspect-text";

        inspect.textContent = "Explore Creature →";


        // ADD INFORMATION

        info.append(
            category,
            heading,
            scientific,
            description,
            inspect
        );

        card.append(img, info);


        // OPEN INSPECTION

        card.addEventListener("click", () => {

            openCreature(creature);

        });


        // KEYBOARD ACCESSIBILITY

        card.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openCreature(creature);

            }

        });


        creatureGrid.appendChild(card);

    });

}


/* =========================================
   5. OPEN CREATURE INSPECTION
========================================= */

function openCreature(creature) {

    // CREATURE IMAGE

    modalImage.src = creature.image || fallbackImage;

    modalImage.alt = creature.name;

    modalImage.onerror = () => {

        modalImage.onerror = null;
        modalImage.src = fallbackImage;

    };


    // CREATURE INFORMATION

    document.getElementById("modalName").textContent =
        creature.name;

    document.getElementById("modalCategory").textContent =
        creature.category;

    document.getElementById("modalScientific").textContent =
        creature.scientific || "Not available";

    document.getElementById("modalDescription").textContent =
        creature.description || "Description unavailable.";


    // CREATURE FACTS

    document.getElementById("modalHabitat").textContent =
        creature.habitat || "Information unavailable";

    document.getElementById("modalDiet").textContent =
        creature.diet || "Information unavailable";

    document.getElementById("modalSize").textContent =
        creature.size || "Information unavailable";

    document.getElementById("modalLifespan").textContent =
        creature.lifespan || "Information unavailable";

    document.getElementById("modalStatus").textContent =
        creature.status || "Information unavailable";

    document.getElementById("modalFact").textContent =
        creature.fact || "More interesting facts coming soon.";


    // SHOW MODAL

    modal.classList.add("active");

    document.body.style.overflow = "hidden";


    // CREATE BUBBLES

    createInspectionBubbles();

}


/* =========================================
   6. SEARCH AND FILTER
========================================= */

function filterCreatures() {

    const search =
        searchInput.value.toLowerCase().trim();

    const category =
        categoryFilter.value;


    const filtered = allCreatures.filter(creature => {

        const matchesName =
            creature.name.toLowerCase().includes(search);


        const matchesScientific =
            (creature.scientific || "")
                .toLowerCase()
                .includes(search);


        const matchesCategory =
            category === "All" ||
            creature.category === category;


        return (
            (matchesName || matchesScientific) &&
            matchesCategory
        );

    });


    displayCreatures(filtered);

}


searchInput.addEventListener("input", filterCreatures);

categoryFilter.addEventListener("change", filterCreatures);


/* =========================================
   7. CLOSE CREATURE INSPECTION
========================================= */

function closeCreatureModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}


closeModal.addEventListener("click", closeCreatureModal);


modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeCreatureModal();

    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCreatureModal();

    }

});


/* =========================================
   8. INITIAL DISPLAY
========================================= */

displayCreatures(allCreatures);


/* =========================================
   AQUAWORLD JAVASCRIPT COMPLETE
========================================= */