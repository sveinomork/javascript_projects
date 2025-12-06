// Project 3: Dynamic Quiz App
// Your code goes here!

// Hint: Create an array of question objects
// Each object should have: question, answers array, and correctAnswer
// Example:
// const questions = [
//     {
//         question: "What is 2 + 2?",
//         answers: ["3", "4", "5", "6"],
//         correctAnswer: 1  // index of correct answer
//     }
// ];

const questions = [
    {
        question: "What is the capital of France?",
        alternatives: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        alternatives: ["Earth", "Mars", "Jupiter", "Saturn"],
        correctAnswer: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        alternatives: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: 3
    }
];

const quizContainer = document.querySelector('#quizContainer');
const questionElement = document.querySelector('#question');
const alternativesContainer = document.querySelector('#answersContainer');
const resultContainer = document.querySelector('#resultsContainer');
const questionNumberElement = document.querySelector('#questionNumber');
const scoreElement = document.querySelector('#score');
const finalScoreElement = document.querySelector('#finalScore');
const btnRestart = document.querySelector('#retryBtn');

let currentQuestionIndex = 0;
let score = 0;




function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    
    // Update question number every time
    questionNumberElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
   
    // Clear previous answers before adding new ones
    alternativesContainer.innerHTML = '';
   
    currentQuestion.alternatives.forEach((alt, index) => {
        const button = document.createElement('button');
        button.textContent = alt;   
        button.addEventListener('click', function() {
            if (index === currentQuestion.correctAnswer) {
                score++;
                scoreElement.textContent = `Score: ${score}`;
            }
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                showResult();
            }   
        });

        alternativesContainer.appendChild(button);
    });
}   

function showResult() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    finalScoreElement.textContent = `Your score: ${score} out of ${questions.length}`;
    btnRestart.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        scoreElement.textContent = `Score: ${score}`;
        quizContainer.classList.remove('hidden');
        resultContainer.classList.add('hidden');
        loadQuestion();
    });
}

loadQuestion();