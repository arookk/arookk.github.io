
// current page
const page = document.body.dataset.page;


// find element
function get(id) {
    return document.getElementById(id);
}


// image path
function imageURL(filename) {
    if (!filename) return "";

    return IMAGE_PATH + filename.split("/").map(encodeURIComponent).join("/");
}


// find creature
function getCreature(id) {
    return CREATURES.find(function (creature) {
        return creature.id === id;
    });
}


// load images
function setupImages() {
    const cards = document.querySelectorAll(".creature-card");

    cards.forEach(function (card) {
        // find creature
        const id = card.dataset.id ||
            card.querySelector("h3")?.textContent.trim().toLowerCase();

        const creature = getCreature(id);

        if (!creature) return;

        // desktop image
        const image = card.querySelector("img");

        if (image) {
            image.src = imageURL(creature.desktop);
            image.alt = creature.name + " folklore illustration";
        }

        // mobile image
        const source = card.querySelector("source");

        if (source) {
            source.srcset = imageURL(creature.mobile);
        }
    });

    // home background
    const hero = document.querySelector(".hero");

    if (hero) {
        hero.style.backgroundImage =
            'url("' + imageURL(ART.hero) + '")';
    }

    // quiz banner
    const banner = document.querySelector(".quiz-promo");

    if (banner) {
        banner.style.backgroundImage =
            'url("' + imageURL(ART.quizBanner) + '")';
    }
}


// saved favorites
function savedFavorites() {
    try {
        const favorites = JSON.parse(
            localStorage.getItem("arcaneFavorites") || "[]"
        );

        return Array.isArray(favorites) ? favorites : [];
    } catch {
        return [];
    }
}


// save favorites
function saveFavorites(favorites) {
    localStorage.setItem(
        "arcaneFavorites",
        JSON.stringify(favorites)
    );
}


// mobile menu
function setupMenu() {
    const button = get("menuToggle");
    const menu = get("mobileNav");

    if (!button || !menu) return;

    button.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("open");

        button.textContent = isOpen ? "✕" : "☰";
        button.setAttribute("aria-expanded", String(isOpen));
        button.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });
}


// explore page
function setupExplore() {
    const search = get("search");
    const region = get("regionFilter");
    const allButton = get("allCreatures");
    const favoritesButton = get("myFavorites");
    const count = get("resultCount");

    const cards = document.querySelectorAll(
        "#creatureGrid .creature-card"
    );

    let favoritesOnly = false;

    // filter creatures
    function filterCreatures() {
        const searchText = search.value.toLowerCase().trim();
        const selectedRegion = region.value;
        const favorites = savedFavorites();

        let visibleCount = 0;

        cards.forEach(function (card) {
            const creature = getCreature(card.dataset.id);

            if (!creature) return;

            // check search
            const matchesSearch =
                creature.name.toLowerCase().includes(searchText) ||
                creature.origin.toLowerCase().includes(searchText) ||
                creature.category.toLowerCase().includes(searchText);

            // check region
            const matchesRegion =
                selectedRegion === "All" ||
                creature.region === selectedRegion;

            // check favorites
            const matchesFavorites =
                !favoritesOnly ||
                favorites.includes(creature.id);

            const show =
                matchesSearch &&
                matchesRegion &&
                matchesFavorites;

            card.hidden = !show;
            card.style.display = show ? "" : "none";

            if (show) visibleCount++;
        });

        count.textContent = "Showing " + visibleCount + " creatures";
    }

    // all creatures
    allButton.addEventListener("click", function () {
        favoritesOnly = false;

        allButton.classList.add("active");
        favoritesButton.classList.remove("active");

        filterCreatures();
    });

    // my favorites
    favoritesButton.addEventListener("click", function () {
        favoritesOnly = true;

        favoritesButton.classList.add("active");
        allButton.classList.remove("active");

        filterCreatures();
    });

    // search events
    search.addEventListener("input", filterCreatures);
    region.addEventListener("change", filterCreatures);

    filterCreatures();
}


// creature profile
function setupCreature() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "dragon";

    const creature = getCreature(id);

    // invalid creature
    if (!creature) {
        get("creatureName").textContent = "CREATURE NOT FOUND";
        return;
    }

    // creature details
    get("creatureName").textContent = creature.name.toUpperCase();
    get("creatureRegion").textContent = creature.region;
    get("creatureOrigin").textContent = creature.origin;
    get("creatureCategory").textContent = creature.category;
    get("creatureDescription").textContent = creature.description;

    document.title = "ARCANE ATLAS | " + creature.name;

    // creature abilities
    const abilities = get("creatureAbilities");

    abilities.innerHTML = "";

    creature.abilities.forEach(function (ability) {
        const item = document.createElement("li");

        item.textContent = ability;
        abilities.appendChild(item);
    });

    // creature images
    const desktopImage = creature.profileDesktop || creature.desktop;
    const mobileImage = creature.profileMobile || creature.mobile;

    const hero = get("profileHero");
    const image = get("creatureMobileImage");
    const source = get("creatureMobileSource");

    if (hero) {
        hero.style.backgroundImage =
            'url("' + imageURL(desktopImage) + '")';
    }

    if (image) {
        image.src = imageURL(desktopImage);
        image.alt = creature.name + " folklore illustration";
    }

    if (source) {
        source.srcset = imageURL(mobileImage);
    }

    // favorites button
    const button = get("favoriteButton");

    function updateButton() {
        const favorites = savedFavorites();

        button.textContent = favorites.includes(id)
            ? "♥ SAVED TO FAVORITES"
            : "SAVE TO FAVORITES";
    }

    // save or remove
    button.addEventListener("click", function () {
        const favorites = savedFavorites();
        const index = favorites.indexOf(id);

        if (index === -1) {
            favorites.push(id);
        } else {
            favorites.splice(index, 1);
        }

        saveFavorites(favorites);
        updateButton();
    });

    updateButton();
}


// atlas page
function setupAtlas() {
    const buttons = document.querySelectorAll(".region-button");
    const cards = document.querySelectorAll(
        "#atlasCards .creature-card"
    );

    const title = get("selectedRegion");
    const description = get("regionDescription");

    // switch region
    function showRegion(region) {
        title.textContent =
            "SELECTED REGION: " + region.toUpperCase();

        const regionInfo = REGIONS[region];

        description.textContent =
            typeof regionInfo === "string"
                ? regionInfo
                : regionInfo?.description ||
                  "Explore legendary creatures associated with " +
                  region + ".";

        // update buttons
        buttons.forEach(function (button) {
            const active = button.dataset.region === region;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        // show cards
        cards.forEach(function (card) {
            const match = card.dataset.region === region;

            card.hidden = !match;
            card.style.display = match ? "" : "none";
        });
    }

    // region clicks
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            showRegion(button.dataset.region);
        });
    });

    showRegion("Europe");
}


// quiz page
function setupQuiz() {
    let questionIndex = 0;
    let score = 0;
    let selectedAnswer = null;
    let submitted = false;

    const questionArea = get("quizQuestionArea");
    const resultArea = get("quizResult");

    const number = get("questionNumber");
    const progress = get("quizProgress");
    const fill = get("progressFill");

    const questionText = get("quizQuestion");
    const answers = document.querySelectorAll(".quiz-answer");

    const feedback = get("quizFeedback");
    const submitButton = get("submitAnswer");
    const nextButton = get("nextQuestion");

    const finalScore = get("finalScore");
    const resultMessage = get("resultMessage");
    const restartButton = get("restartQuiz");

    const scroll = get("scrollPanel");

    // quiz background
    function updateScroll() {
        if (!scroll) return;

        const mobile = window.matchMedia(
            "(max-width: 600px)"
        ).matches;

        const filename = mobile
            ? ART.scrollMobile
            : ART.scrollDesktop;

        if (filename) {
            scroll.style.backgroundImage =
                'url("' + imageURL(filename) + '")';
        }
    }

    updateScroll();
    window.addEventListener("resize", updateScroll);

    // show question
    function showQuestion() {
        const question = QUIZ_QUESTIONS[questionIndex];

        selectedAnswer = null;
        submitted = false;

        // question number
        number.textContent =
            "QUESTION " + (questionIndex + 1) +
            " OF " + QUIZ_QUESTIONS.length;

        // progress bar
        const percentage =
            ((questionIndex + 1) / QUIZ_QUESTIONS.length) * 100;

        fill.style.width = percentage + "%";

        progress.setAttribute(
            "aria-valuemax",
            QUIZ_QUESTIONS.length
        );

        progress.setAttribute(
            "aria-valuenow",
            questionIndex + 1
        );

        questionText.textContent = question.question;

        // reset answers
        answers.forEach(function (button, index) {
            button.textContent =
                "○   " + question.options[index];

            button.disabled = false;

            button.classList.remove(
                "correct",
                "wrong",
                "selected"
            );

            button.setAttribute("aria-pressed", "false");
        });

        // reset feedback
        feedback.textContent = "";
        feedback.className = "quiz-feedback";

        // reset submit
        submitButton.disabled = true;
        submitButton.hidden = false;
        submitButton.style.display = "";

        // reset next
        nextButton.disabled = true;
        nextButton.hidden = true;
        nextButton.style.display = "none";

        nextButton.textContent =
            questionIndex === QUIZ_QUESTIONS.length - 1
                ? "SEE RESULTS →"
                : "NEXT QUESTION →";
    }

    // choose answer
    answers.forEach(function (button, index) {
        button.addEventListener("click", function () {
            if (submitted) return;

            selectedAnswer = index;

            const question = QUIZ_QUESTIONS[questionIndex];

            // update selection
            answers.forEach(function (answer, answerIndex) {
                const selected = answerIndex === index;

                answer.classList.toggle("selected", selected);

                answer.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

                answer.textContent =
                    (selected ? "●   " : "○   ") +
                    question.options[answerIndex];
            });

            submitButton.disabled = false;
        });
    });

    // submit answer
    submitButton.addEventListener("click", function () {
        if (selectedAnswer === null || submitted) return;

        submitted = true;

        const question = QUIZ_QUESTIONS[questionIndex];
        const correct = selectedAnswer === question.correct;

        if (correct) score++;

        // mark answers
        answers.forEach(function (button, index) {
            button.disabled = true;

            if (index === question.correct) {
                button.classList.add("correct");
            }

            if (index === selectedAnswer && !correct) {
                button.classList.add("wrong");
            }
        });

        // answer feedback
        let explanation =
            question.feedback || question.explanation || "";

        if (!explanation) {
            const correctName = question.options[question.correct];

            const creature = CREATURES.find(function (item) {
                return item.name.toLowerCase() ===
                    correctName.toLowerCase();
            });

            if (creature) {
                explanation = creature.description;
            }
        }

        feedback.textContent =
            (correct ? "Correct! " : "Not quite! ") +
            explanation;

        feedback.className =
            "quiz-feedback " +
            (correct ? "feedback-correct" : "feedback-wrong");

        // hide submit
        submitButton.disabled = true;
        submitButton.hidden = true;
        submitButton.style.display = "none";

        // enable next
        nextButton.disabled = false;
        nextButton.hidden = false;
        nextButton.style.display = "";
    });

    // next question
    nextButton.addEventListener("click", function () {
        if (!submitted) return;

        questionIndex++;

        if (questionIndex < QUIZ_QUESTIONS.length) {
            showQuestion();
        } else {
            showResults();
        }
    });

    // show results
    function showResults() {
        questionArea.style.display = "none";

        resultArea.hidden = false;
        resultArea.style.display = "block";

        finalScore.textContent =
            score + "/" + QUIZ_QUESTIONS.length;

        resultMessage.textContent =
            "You got " + score + " out of " +
            QUIZ_QUESTIONS.length + " questions correct.";
    }

    // restart quiz
    restartButton.addEventListener("click", function () {
        questionIndex = 0;
        score = 0;

        resultArea.hidden = true;
        resultArea.style.display = "none";

        questionArea.style.display = "";

        showQuestion();
    });

    // start quiz
    resultArea.hidden = true;
    resultArea.style.display = "none";

    showQuestion();
}


// start website
setupMenu();
setupImages();

if (page === "explore") {
    setupExplore();
}

if (page === "creature") {
    setupCreature();
}

if (page === "atlas") {
    setupAtlas();
}

if (page === "quiz") {
    setupQuiz();
}
