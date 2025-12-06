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
    },
    {
        question: "What is the smallest prime number?",
        alternatives: ["0", "1", "2", "3"],
        correctAnswer: 2
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        alternatives: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
        correctAnswer: 1
    },
    {
        question: "What is the chemical symbol for gold?",
        alternatives: ["Au", "Ag", "Gd", "Go"],
        correctAnswer: 0
    },
    {
        question: "Which country hosted the 2016 Summer Olympics?",
        alternatives: ["China", "Brazil", "UK", "Russia"],
        correctAnswer: 1
    },
    {
        question: "What is the hardest natural substance on Earth?",
        alternatives: ["Gold", "Iron", "Diamond", "Platinum"],
        correctAnswer: 2
    },
    {
        question: "Who painted the Mona Lisa?",
        alternatives: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        correctAnswer: 2
    },
    {
        question: "What is the largest planet in our solar system?",
        alternatives: ["Earth", "Saturn", "Jupiter", "Mars"],
        correctAnswer: 2
    },
    {
        question: "What is the main ingredient in traditional Japanese miso soup?",
        alternatives: ["Soybeans", "Rice", "Seaweed", "Fish"],
        correctAnswer: 0
    },
    {
        question: "In which year did the Titanic sink?",
        alternatives: ["1910", "1912", "1914", "1916"],
        correctAnswer: 1
    },
    {
        question: "What is the currency of Japan?",
        alternatives: ["Yen", "Won", "Dollar", "Euro"],
        correctAnswer: 0
    },
    {
        question: "Which element has the atomic number 1?",
        alternatives: ["Oxygen", "Hydrogen", "Helium", "Carbon"],
        correctAnswer: 1
    },
    {
        question: "What is the capital city of Australia?",
        alternatives: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correctAnswer: 2
    },
    {
        question: "How many continents are there?",
        alternatives: ["5", "6", "7", "8"],
        correctAnswer: 2
    },
    {
        question: "What is the speed of light?",
        alternatives: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"],
        correctAnswer: 0
    },
    {
        question: "Who invented the telephone?",
        alternatives: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Albert Einstein"],
        correctAnswer: 1
    },
    {
        question: "What is the longest river in the world?",
        alternatives: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correctAnswer: 1
    },
    {
        question: "In which country is the Great Barrier Reef located?",
        alternatives: ["Indonesia", "Philippines", "Australia", "Brazil"],
        correctAnswer: 2
    },
    {
        question: "What is the square root of 144?",
        alternatives: ["10", "11", "12", "13"],
        correctAnswer: 2
    },
    {
        question: "Who was the first person to walk on the moon?",
        alternatives: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
        correctAnswer: 1
    },
    {
        question: "What is the boiling point of water at sea level?",
        alternatives: ["90°C", "95°C", "100°C", "105°C"],
        correctAnswer: 2
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        alternatives: ["Python", "Java", "JavaScript", "C++"],
        correctAnswer: 2
    },
    {
        question: "What is the largest mammal in the world?",
        alternatives: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
        correctAnswer: 1
    },
    {
        question: "How many sides does a hexagon have?",
        alternatives: ["5", "6", "7", "8"],
        correctAnswer: 1
    },
    {
        question: "What is the capital of Canada?",
        alternatives: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
        correctAnswer: 2
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        alternatives: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctAnswer: 2
    },
    {
        question: "What year did World War II end?",
        alternatives: ["1943", "1944", "1945", "1946"],
        correctAnswer: 2
    },
    {
        question: "What is the smallest country in the world?",
        alternatives: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correctAnswer: 1
    },
    {
        question: "How many players are on a soccer team?",
        alternatives: ["9", "10", "11", "12"],
        correctAnswer: 2
    },
    {
        question: "What is the freezing point of water in Fahrenheit?",
        alternatives: ["0°F", "32°F", "64°F", "100°F"],
        correctAnswer: 1
    },
    {
        question: "Which organ pumps blood throughout the human body?",
        alternatives: ["Liver", "Lungs", "Heart", "Kidney"],
        correctAnswer: 2
    },
    {
        question: "What is the tallest mountain in the world?",
        alternatives: ["K2", "Mount Everest", "Kilimanjaro", "Denali"],
        correctAnswer: 1
    },
    {
        question: "How many bones are in the adult human body?",
        alternatives: ["186", "206", "226", "246"],
        correctAnswer: 1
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
const timerText = document.querySelector('#timerText');
const timerProgress = document.querySelector('.timer-progress');

let currentQuestionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 5;
let shuffledQuestions = []; // Store the shuffled questions

const QUESTION_TIME = 5; // seconds
const CIRCLE_CIRCUMFERENCE = 157; // 2 * π * radius (25)

// Get random questions without duplicates
function get_random_questions(num) {
    // Create a copy of the questions array and shuffle it
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, num);
}

// Initialize the quiz with random questions
function initQuiz() {
    shuffledQuestions = get_random_questions(questions.length); // Get all questions in random order
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

// Update the display of score and question number
function updateProgress() {
    scoreElement.textContent = `Score: ${score}`;
    questionNumberElement.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`; // Use shuffledQuestions length
}

// Start the countdown timer
function startTimer() {
    timeLeft = QUESTION_TIME;
    timerText.textContent = timeLeft;
    timerProgress.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE;
    timerProgress.classList.remove('warning', 'danger');
    
    timer = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;
        
        // Update circle progress
        const progress = (QUESTION_TIME - timeLeft) / QUESTION_TIME;
        timerProgress.style.strokeDashoffset = CIRCLE_CIRCUMFERENCE * (1 - progress);
        
        // Change color based on time left
        if (timeLeft <= 2) {
            timerProgress.classList.add('danger');
        } else if (timeLeft <= 3) {
            timerProgress.classList.add('warning');
        }
        
        // Time's up!
        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeOut();
        }
    }, 1000);
}

// Stop the timer
function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

// Handle when time runs out
function handleTimeOut() {
    const allButtons = alternativesContainer.querySelectorAll('button');
    allButtons.forEach(btn => btn.disabled = true);
    
    // Show correct answer
    const currentQuestion = shuffledQuestions[currentQuestionIndex]; // Use shuffled questions
    allButtons[currentQuestion.correctAnswer].classList.add('correct');
    
    // Move to next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) { // Use shuffledQuestions length
            loadQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

// Handle when user clicks an answer
function handleAnswer(selectedIndex, correctIndex) {
    stopTimer(); // Stop the timer when answer is clicked
    
    const allButtons = alternativesContainer.querySelectorAll('button');
    
    // Disable all buttons to prevent multiple clicks
    allButtons.forEach(btn => btn.disabled = true);
    
    // Check if answer is correct
    if (selectedIndex === correctIndex) {
        score++;
        updateProgress();
        allButtons[selectedIndex].classList.add('correct');
    } else {
        allButtons[selectedIndex].classList.add('incorrect');
        allButtons[correctIndex].classList.add('correct'); // Show correct answer
    }
    
    // Move to next question after a short delay
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) { // Use shuffledQuestions length
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

// Load and display current question
function loadQuestion() {
    const currentQuestion = shuffledQuestions[currentQuestionIndex]; // Use shuffled questions
    questionElement.textContent = currentQuestion.question;
    
    updateProgress();
    startTimer(); // Start the countdown timer
    
    // Clear previous answers
    alternativesContainer.innerHTML = '';
   
    // Create answer buttons
    currentQuestion.alternatives.forEach((alt, index) => {
        const button = document.createElement('button');
        button.textContent = alt;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => handleAnswer(index, currentQuestion.correctAnswer));
        alternativesContainer.appendChild(button);
    });
}

// Display final results
function showResult() {
    quizContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    
    const percentage = Math.round((score / shuffledQuestions.length) * 100); // Use shuffledQuestions length
    finalScoreElement.textContent = `Your score: ${score} out of ${shuffledQuestions.length} (${percentage}%)`;
}

// Reset quiz to initial state
function resetQuiz() {
    initQuiz(); // Reinitialize with new random order
    quizContainer.classList.remove('hidden');
    resultContainer.classList.add('hidden');
}

// Event listener for restart button
btnRestart.addEventListener('click', resetQuiz);

initQuiz(); // Start the quiz with random questions