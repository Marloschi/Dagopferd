// 1. Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// 2. Galerie-Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const photoCards = document.querySelectorAll(".photo-card");

if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            photoCards.forEach((card) => {
                if (filter === "all" || card.dataset.category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

// 3. Lightbox für Galerie-Bilder
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

if (lightbox) {
    document.querySelectorAll(".photo-card img").forEach((img) => {
        img.addEventListener("click", () => {
            lightboxImg.src = img.src;
            lightboxCaption.textContent = img.alt;
            lightbox.classList.add("active");
        });
    });

    const closeModal = () => lightbox.classList.remove("active");
    lightboxClose.addEventListener("click", closeModal);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeModal();
    });
}

// 4. Zufalls-Zitate (zitate.html)
const quotes = [
    { text: "„Vertrau mir, ich kenn eine Abkürzung.“", context: "Kurz bevor wir uns 40 Minuten verlaufen haben" },
    { text: "„Ich bin in 5 Minuten da.“", context: "War noch nicht mal angezogen" },
    { text: "„Das trink ich nur heute, ab morgen mach ich ernst.“", context: "Jeder Freitagseit 2022" },
    { text: "„Wie schwer kann das schon sein?“", context: "Berühmte letzte Worte" },
    { text: "„Morgen geh ich fix früh schlafen.“", context: "Um 03:14 Uhr im Discord" }
];

const randomQuoteBtn = document.getElementById("randomQuoteBtn");
const quoteOutput = document.getElementById("quoteOutput");
const quoteContext = document.getElementById("quoteContext");

if (randomQuoteBtn && quoteOutput) {
    randomQuoteBtn.addEventListener("click", () => {
        const pick = quotes[Math.floor(Math.random() * quotes.length)];
        quoteOutput.textContent = pick.text;
        if (quoteContext) quoteContext.textContent = pick.context;
    });
}

// 5. Quiz (quiz.html)
const quizData = [
    {
        question: "Was sagt er, wenn er eigentlich noch 30 Minuten zu spät kommt?",
        options: ["Ich bin ehrlich noch daheim", "Bin in 5 Minuten da", "Fahr schon mal ohne mich", "Ich komme heute gar nicht"],
        answer: 1
    },
    {
        question: "Was ist sein größter natürlicher Feind?",
        options: ["Freitagabend", "Wecker vor 10 Uhr", "Gratis Essen", "Sofa"],
        answer: 1
    },
    {
        question: "Wie endet der Satz ‚Ich hab da eine gute Idee…‘ meistens?",
        options: ["Mit einem Pokal", "Mit leichtem Chaos", "Er geht schlafen", "Gar nicht"],
        answer: 1
    }
];

const quizContainer = document.getElementById("quizContainer");

if (quizContainer) {
    let current = 0;
    let score = 0;

    function renderQuestion() {
        const q = quizData[current];
        quizContainer.innerHTML = `
            <div class="quiz-progress">Frage ${current + 1} von ${quizData.length}</div>
            <h2 class="quiz-question">${q.question}</h2>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `<button class="quiz-option" data-index="${i}">${opt}</button>`).join("")}
            </div>
        `;

        quizContainer.querySelectorAll(".quiz-option").forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosen = Number(btn.dataset.index);
                const buttons = quizContainer.querySelectorAll(".quiz-option");
                buttons.forEach((b) => (b.disabled = true));

                if (chosen === q.answer) {
                    btn.classList.add("correct");
                    score++;
                } else {
                    btn.classList.add("wrong");
                    buttons[q.answer].classList.add("correct");
                }

                setTimeout(() => {
                    current++;
                    if (current < quizData.length) {
                        renderQuestion();
                    } else {
                        showResult();
                    }
                }, 900);
            });
        });
    }

    function showResult() {
        quizContainer.innerHTML = `
            <div class="quiz-result">
                <h2>${score} / ${quizData.length} Punkte</h2>
                <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
                    ${score === quizData.length ? "Du kennst ihn leider viel zu gut." : "Noch Ausbaupotenzial – schau dir die Galerie an!"}
                </p>
                <button class="btn" id="restartQuiz">Nochmal spielen</button>
            </div>
        `;
        document.getElementById("restartQuiz").addEventListener("click", () => {
            current = 0;
            score = 0;
            renderQuestion();
        });
    }

    renderQuestion();
}
