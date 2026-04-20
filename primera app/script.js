const questions = [
    {
        question: "¿Quién es el protagonista principal de 'One Piece' que busca convertirse en el Rey de los Piratas?",
        options: ["Roronoa Zoro", "Monkey D. Luffy", "Vinsmoke Sanji", "Portgas D. Ace"],
        correct: 1
    },
    {
        question: "En 'My Hero Academia', ¿cómo se llama el don heredado por Izuku Midoriya?",
        options: ["All For One", "Explosión", "One For All", "Mitad Frío Mitad Caliente"],
        correct: 2
    },
    {
        question: "¿Cuál es el nombre del Shinigami que deja caer su Death Note en el mundo humano?",
        options: ["Rem", "Ryuk", "Gelus", "Sidoh"],
        correct: 1
    },
    {
        question: "¿Quién fue el legendario maestro del Equipo 7 en la serie original de 'Naruto'?",
        options: ["Jiraiya", "Orochimaru", "Tsunade Senju", "Kakashi Hatake"],
        correct: 3
    },
    {
        question: "¿Cómo se llama la poderosa gema que Kagome e InuYasha intentan reconstruir?",
        options: ["Esfera de las 4 Almas (Shikon)", "Piedra Filosofal", "Hogyoku", "Cristal de Plata"],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const questionCounter = document.getElementById('question-counter');
const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');

// Event Listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    optionsContainer.innerHTML = '';
    
    // Update UI
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionCounter.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(selectedIndex) {
    const question = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    // Disable all buttons after selection
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === question.correct) {
        buttons[selectedIndex].classList.add('correct');
        buttons[selectedIndex].classList.add('bounce');
        score++;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[selectedIndex].classList.add('shake');
        buttons[question.correct].classList.add('correct');
    }

    // Wait a bit before showing next question
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    // Animate score
    let currentDisplayScore = 0;
    finalScore.textContent = 0;
    
    const interval = setInterval(() => {
        if (currentDisplayScore >= score) {
            clearInterval(interval);
        } else {
            currentDisplayScore++;
            finalScore.textContent = currentDisplayScore;
        }
    }, 200);

    // Dynamic message
    if (score === 5) {
        resultMessage.textContent = "¡Eres un verdadero Otaku nivel Dios! 🏆";
    } else if (score >= 3) {
        resultMessage.textContent = "¡Muy bien! Conoces bastante de anime. 🍙";
    } else {
        resultMessage.textContent = "Parece que necesitas ver más anime... ¡Sigue practicando! 📺";
    }
    
    progressBar.style.width = '100%';
}
