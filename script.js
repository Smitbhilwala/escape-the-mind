
let level = 0;
let lives = 3;
let score = 0;
let time = 300;
let timer;
let sequenceTimer;
let locked = false;
let currentPuzzles = [];

const home = document.getElementById("home");
const play = document.getElementById("play");
const result = document.getElementById("result");


// RANDOM PUZZLE BANK

const wordPuzzles = [
    { clue: "T A N E P L", answer: "PLANET" },
    { clue: "N A R D E G", answer: "GARDEN" },
    { clue: "G D I R B E", answer: "BRIDGE" },
    { clue: "L O H O C S", answer: "SCHOOL" },
    { clue: "Z L Z P U E", answer: "PUZZLE" }
];

const detectivePuzzles = [
    {
        clue: [
            "A painting disappeared from the art room.",
            "Riya was in the garden.",
            "Aman was in the library.",
            "Raj was the only person seen entering the art room."
        ],
        answer: "RAJ"
    },
    {
        clue: [
            "A book went missing from the classroom.",
            "Neha was in the playground.",
            "Jay was in the canteen.",
            "Mira was the only person seen entering the classroom."
        ],
        answer: "MIRA"
    },
    {
        clue: [
            "A watch disappeared from the office.",
            "Dev was in the meeting room.",
            "Sara was in the garden.",
            "Karan was the only person seen entering the office."
        ],
        answer: "KARAN"
    }
];

const finalPuzzles = [
    {
        clue: [
            "First digit = 2 + 3",
            "Second digit = 12 ÷ 3",
            "Third digit = 9 - 2",
            "Fourth digit = 3 × 2"
        ],
        answer: "5476"
    },
    {
        clue: [
            "First digit = 8 - 2",
            "Second digit = 2 × 3",
            "Third digit = 10 ÷ 2",
            "Fourth digit = 9 - 5"
        ],
        answer: "6654"
    },
    {
        clue: [
            "First digit = 3 × 2",
            "Second digit = 9 - 4",
            "Third digit = 2 + 5",
            "Fourth digit = 12 ÷ 3"
        ],
        answer: "6574"
    }
];


// RANDOM ITEM FUNCTION
function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}


// CREATE RANDOM COLOUR SEQUENCE
function makeColourPuzzle() {
    const colours = [
        "RED", "BLUE", "GREEN",
        "YELLOW", "PURPLE", "ORANGE"
    ];

    let sequence = [];

    for (let i = 0; i < 4; i++) {
        sequence.push(randomItem(colours));
    }

    return {
        title: "LEVEL 2 - COLOUR MEMORY",
        question: "Remember the colour sequence.",
        clues: [sequence.join(" ➜ ")],
        answer: sequence.join(""),
        memory: true
    };
}


// CREATE RANDOM MATHS PUZZLE
function makeMathPuzzle() {
    let a = Math.floor(Math.random() * 8) + 2;
    let b = Math.floor(Math.random() * 7) + 2;
    let c = Math.floor(Math.random() * 9) + 1;

    return {
        title: "LEVEL 3 - BODMAS MATHS",
        question: "Solve using BODMAS:",
        clues: [`${a} + ${b} × ${c}`],
        answer: String(a + b * c)
    };
}


// CREATE ALL FIVE LEVELS
function createPuzzles() {
    let word = randomItem(wordPuzzles);
    let detective = randomItem(detectivePuzzles);
    let final = randomItem(finalPuzzles);

    currentPuzzles = [
        {
            title: "LEVEL 1 - MYSTERY WORD",
            question: "Unscramble the letters.",
            clues: [word.clue],
            answer: word.answer
        },

        makeColourPuzzle(),

        makeMathPuzzle(),

        {
            title: "LEVEL 4 - MYSTERY DETECTIVE",
            question: "Who should the detective investigate first?",
            clues: detective.clue,
            answer: detective.answer
        },

        {
            title: "LEVEL 5 - FINAL ESCAPE",
            question: "Find the four-digit password.",
            clues: final.clue,
            answer: final.answer
        }
    ];
}


// HOW TO PLAY DROPDOWN
function toggleRules() {
    const rules = document.getElementById("rules");
    const arrow = document.getElementById("arrow");

    rules.classList.toggle("hide");

    arrow.textContent = rules.classList.contains("hide")
        ? "▼" : "▲";
}


// START GAME
function startGame() {
    clearInterval(timer);
    clearTimeout(sequenceTimer);

    level = 0;
    lives = 3;
    score = 0;
    time = 300;
    locked = false;

    createPuzzles();

    home.classList.add("hide");
    result.classList.add("hide");
    play.classList.remove("hide");

    updateLives();

    document.getElementById("score").textContent = score;

    countdown();
    loadLevel();
}


// TIMER
function countdown() {
    timer = setInterval(() => {
        time--;

        let min = Math.floor(time / 60);
        let sec = time % 60;

        document.getElementById("timer").textContent =
            String(min).padStart(2, "0") + ":" +
            String(sec).padStart(2, "0");

        if (time <= 0) {
            endGame(false);
        }
    }, 1000);
}


// LOAD LEVEL
function loadLevel() {
    clearTimeout(sequenceTimer);
    locked = false;

    const p = currentPuzzles[level];

    document.getElementById("levelTitle").textContent = p.title;
    document.getElementById("question").textContent = p.question;
    document.getElementById("message").textContent = "";
    document.getElementById("answer").value = "";
    document.getElementById("answer").disabled = false;

    const clues = document.getElementById("clues");
    clues.innerHTML = "";

    p.clues.forEach(clue => {
        const line = document.createElement("div");
        line.className = "clue";
        line.textContent = clue;
        clues.appendChild(line);
    });

    // HIDE COLOUR SEQUENCE AFTER 4 SECONDS
    if (p.memory) {
        locked = true;
        document.getElementById("answer").disabled = true;

        sequenceTimer = setTimeout(() => {
            hideSequence();
        }, 4000);
    }
}


// HIDE COLOUR SEQUENCE
function hideSequence() {
    document.getElementById("clues").innerHTML =
        "<div class='clue'>Sequence hidden! Enter colours in order.</div>";

    locked = false;
    document.getElementById("answer").disabled = false;
    document.getElementById("answer").focus();
}


// UPDATE LIVES
function updateLives() {
    document.getElementById("lives").textContent = lives;
}


// CHECK ANSWER
function checkAnswer() {
    if (locked) return;

    const answer = document.getElementById("answer")
        .value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");

    if (answer === "") {
        document.getElementById("message").textContent =
            "Please enter an answer!";
        return;
    }

    if (answer === currentPuzzles[level].answer) {

        score += 100;
        document.getElementById("score").textContent = score;

        level++;

        if (level === currentPuzzles.length) {
            endGame(true);
        } else {
            loadLevel();
        }

    } else {
        lives--;
        updateLives();

        if (lives <= 0) {
            endGame(false);
            return;
        }

        document.getElementById("message").textContent =
            "Wrong answer! Try again. Lives left: " + lives;

        // SHOW COLOUR SEQUENCE AGAIN
        if (currentPuzzles[level].memory) {
            locked = true;
            document.getElementById("answer").disabled = true;

            const clues = document.getElementById("clues");
            clues.innerHTML = "";

            const line = document.createElement("div");
            line.className = "clue";
            line.textContent = currentPuzzles[level].clues[0];
            clues.appendChild(line);

            sequenceTimer = setTimeout(() => {
                hideSequence();
            }, 4000);
        }
    }

    document.getElementById("answer").value = "";
}


// GAME RESULT
function endGame(win) {
    clearInterval(timer);
    clearTimeout(sequenceTimer);

    play.classList.add("hide");
    result.classList.remove("hide");

    document.getElementById("resultTitle").textContent =
        win ? "🎉 YOU ESCAPED!" : "💀 GAME OVER";

    document.getElementById("resultText").textContent =
        win ? "Congratulations! You completed all 5 levels!" :
        "You could not escape this time. Try again!";

    document.getElementById("finalScore").textContent = score;
}


// SUBMIT ANSWER USING ENTER KEY
document.getElementById("answer").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
});
