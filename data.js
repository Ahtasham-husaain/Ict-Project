/* ==========================================
   AQUAWORLD - MARINE CREATURE DATABASE
   140 MARINE CREATURES
   INDIVIDUAL WIKIPEDIA IMAGE RETRIEVAL
========================================== */


// ==========================================
// 1. MARINE CREATURE CATEGORIES
// ==========================================

const creatureGroups = {

    "Sharks": [
        "Great White Shark", "Whale Shark", "Hammerhead Shark",
        "Tiger Shark", "Bull Shark", "Mako Shark", "Goblin Shark",
        "Basking Shark", "Thresher Shark", "Nurse Shark",
        "Blue Shark", "Blacktip Reef Shark", "Leopard Shark",
        "Frilled Shark", "Greenland Shark"
    ],

    "Whales": [
        "Blue Whale", "Humpback Whale", "Sperm Whale",
        "Fin Whale", "Gray Whale", "Beluga Whale", "Narwhal",
        "Bowhead Whale", "Minke Whale", "Sei Whale",
        "Bryde's Whale", "Pilot Whale"
    ],

    "Dolphins & Porpoises": [
        "Bottlenose Dolphin", "Common Dolphin", "Spinner Dolphin",
        "Risso's Dolphin", "Amazon River Dolphin", "Orca",
        "Harbor Porpoise", "Vaquita", "Dusky Dolphin",
        "Striped Dolphin"
    ],

    "Tropical Fish": [
        "Clownfish", "Blue Tang", "Angelfish", "Lionfish",
        "Butterflyfish", "Parrotfish", "Surgeonfish",
        "Mandarinfish", "Moorish Idol", "Triggerfish",
        "Pufferfish", "Boxfish", "Seahorse", "Pipefish",
        "Damselfish", "Wrasse", "Goby", "Cardinalfish",
        "Royal Gramma", "Bannerfish"
    ],

    "Deep-Sea Creatures": [
        "Anglerfish", "Viperfish", "Fangtooth Fish",
        "Gulper Eel", "Barreleye Fish", "Dragonfish",
        "Giant Isopod", "Sea Pig", "Black Swallower",
        "Hatchetfish", "Tripod Fish", "Cookiecutter Shark",
        "Lanternfish", "Snailfish", "Pelican Eel"
    ],

    "Octopuses & Squids": [
        "Giant Pacific Octopus", "Blue-Ringed Octopus",
        "Common Octopus", "Mimic Octopus", "Coconut Octopus",
        "Blanket Octopus", "Vampire Squid", "Giant Squid",
        "Colossal Squid", "Humboldt Squid", "Cuttlefish",
        "Bobtail Squid"
    ],

    "Sea Turtles": [
        "Green Sea Turtle", "Loggerhead Sea Turtle",
        "Leatherback Sea Turtle", "Hawksbill Sea Turtle",
        "Olive Ridley Sea Turtle", "Kemp's Ridley Sea Turtle",
        "Flatback Sea Turtle"
    ],

    "Rays & Skates": [
        "Giant Manta Ray", "Reef Manta Ray", "Eagle Ray",
        "Stingray", "Blue Spotted Ray", "Electric Ray",
        "Thornback Ray", "Whiptail Stingray", "Devil Ray",
        "Shovelnose Ray"
    ],

    "Crustaceans": [
        "Blue Crab", "King Crab", "Hermit Crab", "Lobster",
        "Spiny Lobster", "Mantis Shrimp", "Japanese Spider Crab",
        "Coconut Crab", "Krill", "Barnacle", "Pistol Shrimp",
        "Snow Crab"
    ],

    "Jellyfish": [
        "Moon Jellyfish", "Box Jellyfish", "Lion's Mane Jellyfish",
        "Portuguese Man o' War", "Immortal Jellyfish",
        "Comb Jelly", "Cannonball Jellyfish", "Sea Nettle"
    ],

    "Coral & Other Marine Life": [
        "Brain Coral", "Staghorn Coral", "Elkhorn Coral",
        "Sea Anemone", "Sea Star", "Brittle Star",
        "Sea Urchin", "Sea Cucumber", "Sea Sponge",
        "Giant Clam", "Nautilus", "Feather Star",
        "Sea Lily", "Tube Worm", "Sea Fan"
    ],

    "Sea Snakes & Other Reptiles": [
        "Yellow-Bellied Sea Snake", "Banded Sea Krait",
        "Olive Sea Snake", "Marine Iguana"
    ]

};


// ==========================================
// 2. WIKIPEDIA PAGE TITLES
// ==========================================

// These titles help Wikipedia find the intended article
// when a creature's common name differs from its page title.

const pageAliases = {

    "Orca": "Killer whale",
    "Blue Tang": "Paracanthurus hepatus",
    "Sea Star": "Starfish",
    "Giant Manta Ray": "Giant oceanic manta ray",
    "Reef Manta Ray": "Reef manta ray",
    "Moon Jellyfish": "Aurelia aurita",
    "Immortal Jellyfish": "Turritopsis dohrnii",
    "Blue-Ringed Octopus": "Blue-ringed octopus",
    "Giant Pacific Octopus": "Giant Pacific octopus",
    "Japanese Spider Crab": "Japanese spider crab",
    "Moorish Idol": "Moorish idol",
    "Portuguese Man o' War": "Portuguese man o' war",
    "Marine Iguana": "Marine iguana",
    "Green Sea Turtle": "Green sea turtle",
    "Loggerhead Sea Turtle": "Loggerhead sea turtle",
    "Hawksbill Sea Turtle": "Hawksbill sea turtle",
    "Olive Ridley Sea Turtle": "Olive ridley sea turtle",
    "Kemp's Ridley Sea Turtle": "Kemp's ridley sea turtle",
    "Flatback Sea Turtle": "Flatback sea turtle",
    "Blue Spotted Ray": "Bluespotted ribbontail ray",
    "Giant Isopod": "Giant isopod",
    "Sea Pig": "Scotoplanes",
    "Black Swallower": "Black swallower",
    "Barreleye Fish": "Barreleye",
    "Fangtooth Fish": "Fangtooth",
    "Tripod Fish": "Tripod fish",
    "Cookiecutter Shark": "Cookiecutter shark",
    "Pelican Eel": "Pelican eel",
    "Coconut Octopus": "Amphioctopus marginatus",
    "Blanket Octopus": "Blanket octopus",
    "Vampire Squid": "Vampire squid",
    "Colossal Squid": "Colossal squid",
    "Humboldt Squid": "Humboldt squid",
    "Cuttlefish": "Cuttlefish",
    "Blue-Ringed Octopus": "Blue-ringed octopus",
    "Portuguese Man o' War": "Portuguese man o' war",
    "Yellow-Bellied Sea Snake": "Yellow-bellied sea snake",
    "Banded Sea Krait": "Banded sea krait",
    "Olive Sea Snake": "Olive sea snake",
    "Thornback Ray": "Thornback ray",
    "Shovelnose Ray": "Shovelnose ray",
    "Lion's Mane Jellyfish": "Lion's mane jellyfish",
    "Cannonball Jellyfish": "Cannonball jellyfish",
    "Sea Nettle": "Sea nettle",
    "Brain Coral": "Brain coral",
    "Staghorn Coral": "Staghorn coral",
    "Elkhorn Coral": "Elkhorn coral",
    "Feather Star": "Feather star",
    "Sea Lily": "Sea lily",
    "Sea Fan": "Sea fan",
    "Tube Worm": "Tube worm"

};


// ==========================================
// 3. CREATE COMPLETE CREATURE DATABASE
// ==========================================

const allCreatures = [];

Object.entries(creatureGroups).forEach(
    ([category, names]) => {

        names.forEach(name => {

            allCreatures.push({

                id: name.toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-"),

                name: name,

                category: category,

                wiki: pageAliases[name] || name,

                scientific: "Loading scientific name...",

                description: "Loading creature information...",

                habitat: "See species description",

                diet: "See species description",

                size: "See species description",

                lifespan: "See species description",

                status: "Not yet verified",

                fact: "Explore this fascinating marine creature.",

                image: null,

                sourceUrl: null,

                imageStatus: "Loading"

            });

        });

    }
);


// ==========================================
// 4. EXTRACT SCIENTIFIC NAME
// ==========================================

function extractScientificName(description) {

    const match = description.match(
        /\(([A-Z][a-z]+ [a-z]+)\)/
    );

    return match
        ? match[1]
        : "Not listed in article summary";

}


// ==========================================
// 5. LOAD INDIVIDUAL WIKIPEDIA IMAGE
// ==========================================

async function loadCreatureDetails(creature) {

    const pageTitle = creature.wiki;

    const url =
        "https://en.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(pageTitle.replace(/ /g, "_"));

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Wikipedia article unavailable");
        }

        const data = await response.json();

        // Do not use disambiguation pages.

        if (data.type !== "standard") {
            throw new Error("Not a standard article");
        }

        // Get the image belonging to this article.

        creature.image =
            data.thumbnail?.source ||
            data.originalimage?.source ||
            null;

        // Get article description.

        creature.description =
            data.extract ||
            "Description is not available.";

        // Extract scientific name if available.

        creature.scientific =
            extractScientificName(data.extract || "");

        // Save the article URL.

        creature.sourceUrl =
            data.content_urls?.desktop?.page || null;

        // Save article description as a short fact.

        creature.fact =
            data.description ||
            "Discover more about this marine creature.";

        creature.imageStatus = creature.image
            ? "Image loaded"
            : "Image unavailable";

        return creature;

    }

    catch (error) {

        console.warn(
            "Could not load:",
            creature.name,
            error.message
        );

        creature.image = null;

        creature.description =
            "Creature information could not be retrieved.";

        creature.scientific =
            "Information unavailable";

        creature.imageStatus =
            "Image unavailable";

        return creature;

    }

}


// ==========================================
// 6. LOAD ALL 140 CREATURES
// ==========================================

async function loadAllCreatureDetails() {

    let index = 0;

    const workers = [];

    async function worker() {

        while (index < allCreatures.length) {

            const currentIndex = index++;

            await loadCreatureDetails(
                allCreatures[currentIndex]
            );

        }

    }

    // Eight requests at a time.

    for (let i = 0; i < 8; i++) {

        workers.push(worker());

    }

    await Promise.all(workers);

    const loadedImages =
        allCreatures.filter(c => c.image).length;

    console.log(
        "AquaWorld database loaded:",
        allCreatures.length,
        "creatures"
    );

    console.log(
        "Images successfully retrieved:",
        loadedImages
    );

    console.log(
        "Images unavailable:",
        allCreatures.length - loadedImages
    );

    // Refresh the creature display after loading.

    if (typeof filterCreatures === "function") {
        filterCreatures();
    }

    return allCreatures;

}


// ==========================================
// 7. START DATABASE
// ==========================================

const creatureDataReady =
    loadAllCreatureDetails();