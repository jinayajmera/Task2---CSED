function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function generateQuote() {
    let quotes = [
        "Success starts with self-belief.",
        "Dream big and work hard.",
        "Coding is creativity with logic.",
        "Every expert was once a beginner.",
        "Small progress is still progress."
    ];
    let randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerHTML =
        quotes[randomIndex];
}
function changeImage() {
    let image = document.getElementById("funImage");
    if (image.src.includes("notsocool.jpeg")) {
        image.src = "pic.jpeg";
        image.style.borderRadius = "10px";
    }
    else {
        image.src = "notsocool.jpeg";
        image.style.borderRadius = "50%";
    }
}
function showCSED() {
    document.getElementById("csedMessage").innerHTML =
        "❤️ " +
        "<span style='color:red;'>C</span>" +
        "<span style='color:orange;'>S</span>" +
        "<span style='color:green;'>E</span>" +
        "<span style='color:blue;'>D</span>" +
        " ❤️";
}
function checkAnswer(button, isCorrect) {
    if (isCorrect) {
        document.getElementById("quizResult").innerHTML =
            "Correct Answer 🎉";
    }
    else {
        document.getElementById("quizResult").innerHTML =
            "Wrong Answer ❌";
    }
}
