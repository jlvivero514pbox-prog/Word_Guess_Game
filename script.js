// Array of secret words 
const words = ["javascript", "python", "swift", "ruby", "sql", "html", "java"];

let secretWord = words[Math.floor(Math.random() * words.length)];
console.log("Secret Word (for testing):", secretWord);

// Max attempts
let maxAttempts = 5;
let attemptsLeft = maxAttempts;

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const hint = document.getElementById("hint");

// hint
hint.textContent = "Hint: The word starts with '" +
    secretWord.charAt(0).toUpperCase() + "'";

function checkGuess() {

    let userGuess = guessInput.value.trim().toLowerCase();

    if (attemptsLeft <= 0) return;

    if (userGuess === "") {
        attemptsLeft--;
        message.textContent =
            "Incorrect guess. You have " + attemptsLeft +
            " attempts left. Try again!";
    }

    // Correct
    else if (userGuess === secretWord) {
        message.textContent =
            "Congratulations! You guessed the secret word!";
        document.body.style.backgroundColor = "lightgreen";
        submitBtn.disabled = true;
    }

    // Incorrect
    else {
        attemptsLeft--;

        if (attemptsLeft > 0) {
            message.textContent =
                "Incorrect guess. You have " + attemptsLeft +
                " attempts left. Try again!";
        } else {
            message.textContent =
                "Game over! The secret word was '" +
                secretWord + "'.";
            document.body.style.backgroundColor = "lightcoral";
            submitBtn.disabled = true;
        }
    }

    guessInput.value = "";
}

// Restart
function restartGame() {

    secretWord = words[Math.floor(Math.random() * words.length)];
    console.log("Secret Word (for testing):", secretWord);

    attemptsLeft = maxAttempts;
    message.textContent = "";
    guessInput.value = "";
    submitBtn.disabled = false;
    document.body.style.backgroundColor = "white";

    hint.textContent = "Hint: The word starts with '" +
        secretWord.charAt(0).toUpperCase() + "'";
}

submitBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

restartBtn.addEventListener("click", restartGame);