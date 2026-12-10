
/*
  ARCANE ATLAS - WEBSITE DATA

  This file stores:
  1. Image locations
  2. Creature information
  3. Regions
  4. Quiz questions and feedback
*/


// -------------------- IMAGE LOCATIONS --------------------

const IMAGE_PATH = "images/";

const ART = {
    hero: "Desktop/Homepage.png",
    quizBanner: "Desktop/Homepage quiz.png",
    scrollDesktop: "Desktop/Quiz question card.png",
    scrollMobile: "Mobile/Quiz question card.png"
};


// -------------------- CREATURE INFORMATION --------------------

const CREATURES = [

    // DRAGON
    {
        id: "dragon",
        name: "Dragon",
        region: "Europe",
        origin: "European Folklore",
        category: "Beast",

        desktop: "Desktop/HomepageDRAGON.png",
        mobile: "Mobile/DRAGON.png",

        profileDesktop: "Desktop/CreatureP Dragon.png",
        profileMobile: "Mobile/CreatureDRAGON.png",

        description:
            "Dragons are legendary creatures found in European folklore. They are often depicted as powerful, winged beings associated with fire, treasure and ancient myths.",

        abilities: [
            "Fire Breathing",
            "Flight",
            "Immense Strength"
        ]
    },

    // KITSUNE
    {
        id: "kitsune",
        name: "Kitsune",
        region: "Asia",
        origin: "Japanese Folklore",
        category: "Fox Spirit",

        desktop: "Desktop/HomepageKITSUNE.png",
        mobile: "Mobile/KITSUNE.png",

        profileDesktop: "Desktop/CreatureP Kitsune.png",
        profileMobile: "Mobile/CreatureKITSUNE.png",

        description:
            "Kitsune are magical fox spirits from Japanese folklore. They are known for their intelligence and their ability to change shape. Some stories describe them as helpful spirits, while others show them as clever tricksters.",

        abilities: [
            "Shape Shifting",
            "Illusions",
            "Intelligence"
        ]
    },

    // PHOENIX
    {
        id: "phoenix",
        name: "Phoenix",
        region: "Europe",
        origin: "Ancient Greek Traditions",
        category: "Mythical Bird",

        desktop: "Desktop/HomepagePHOENIX.png",
        mobile: "Mobile/PHOENIX.png",

        profileDesktop: "Desktop/CreatureP PHOENIX.png",
        profileMobile: "Mobile/CreaturePHOENIX.png",

        description:
            "The Phoenix is a legendary bird linked to fire, renewal and new beginnings. In many versions of the story, the bird rises again after being destroyed by fire.",

        abilities: [
            "Rebirth",
            "Flight",
            "Connection to Fire"
        ]
    },

    // KRAKEN
    {
        id: "kraken",
        name: "Kraken",
        region: "Oceans",
        origin: "Scandinavian Folklore",
        category: "Sea Monster",

        desktop: "Desktop/ExploreCKRAKEN.png",
        mobile: "Mobile/KRAKEN.png",

        profileDesktop: "Desktop/CreatureP KRAKEN.png",
        profileMobile: "Mobile/CreatureKRAKEN.png",
        description:
            "The Kraken is a giant sea monster from Scandinavian legends. Sailors believed it lived deep beneath the ocean and could pull ships into the water with its enormous tentacles.",

        abilities: [
            "Giant Tentacles",
            "Underwater Strength",
            "Enormous Size"
        ]
    },

    // ANANSI
    {
        id: "anansi",
        name: "Anansi",
        region: "Africa",
        origin: "Akan Folklore",
        category: "Trickster",

        desktop: "Desktop/ExploreCANANSI.png",
        mobile: "Mobile/ANANSI.png",

        profileDesktop: "Desktop/CreatureP ANANSI.png",
        profileMobile: "Mobile/CreatureANANSI.png",

        description:
            "Anansi is a famous trickster from Akan storytelling traditions in West Africa. Often shown as a spider, he uses clever ideas and tricks to overcome problems.",

        abilities: [
            "Clever Thinking",
            "Storytelling",
            "Trickery"
        ]
    },

    // BANSHEE
    {
        id: "banshee",
        name: "Banshee",
        region: "Europe",
        origin: "Irish Folklore",
        category: "Spirit",

        desktop: "Desktop/ExploreCBANSHEE.png",
        mobile: "Mobile/BANSHEE.png",

        profileDesktop: "Desktop/CreatureP BANSHEE.png",
        profileMobile: "Mobile/CreatureBANSHEE.png",

        description:
            "The Banshee is a mysterious spirit from Irish folklore. She is known for her mournful cry, which is traditionally believed to warn that someone in a family may soon die.",

        abilities: [
            "Supernatural Cry",
            "Spirit Form",
            "Warning of Death"
        ]
    }

];


// -------------------- REGIONS --------------------

const REGIONS = [
    "Europe",
    "Asia",
    "Africa",
    "Oceans"
];


// -------------------- QUIZ QUESTIONS --------------------

const QUIZ_QUESTIONS = [

    // QUESTION 1
    {
        question:
            "Which mythical creature is a fox spirit from Japanese folklore?",

        options: [
            "Dragon",
            "Kitsune",
            "Kraken",
            "Phoenix"
        ],

        correct: 1,

        feedback:
            "Kitsune are magical fox spirits from Japanese folklore, famous for their intelligence and shapeshifting abilities."
    },

    // QUESTION 2
    {
        question:
            "Which creature is known for rising again after being destroyed by fire?",

        options: [
            "Banshee",
            "Kraken",
            "Phoenix",
            "Anansi"
        ],

        correct: 2,

        feedback:
            "The Phoenix is a legendary bird that represents rebirth and renewal, rising again after being consumed by fire."
    },

    // QUESTION 3
    {
        question:
            "Which creature is a giant sea monster?",

        options: [
            "Kraken",
            "Kitsune",
            "Dragon",
            "Banshee"
        ],

        correct: 0,

        feedback:
            "The Kraken is a gigantic sea monster from Scandinavian folklore, feared for its enormous tentacles and strength."
    },

    // QUESTION 4
    {
        question:
            "Which character is a clever spider trickster?",

        options: [
            "Phoenix",
            "Anansi",
            "Dragon",
            "Kitsune"
        ],

        correct: 1,

        feedback:
            "Anansi is a clever spider trickster from West African folklore who uses intelligence to overcome challenges."
    },

    // QUESTION 5
    {
        question:
            "Which creature is known for a mournful warning cry?",

        options: [
            "Kraken",
            "Phoenix",
            "Banshee",
            "Dragon"
        ],

        correct: 2,

        feedback:
            "The Banshee is a spirit from Irish folklore whose haunting cry is believed to warn of an approaching death."
    }

];
