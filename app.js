document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const headerTitle = document.getElementById('header-title');
    
    // Views
    const startView = document.getElementById('start-view');
    const quizInfoView = document.getElementById('quiz-info-view');
    const quizView = document.getElementById('quiz-view');
    const resultView = document.getElementById('result-view');
    
    // Quiz Elements
    const startBtn = document.getElementById('start-btn');
    const currentQNum = document.getElementById('current-q-num');
    const totalQNum = document.getElementById('total-q-num');
    const progressBar = document.getElementById('progress-bar');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    
    // Result Elements
    const scoreText = document.getElementById('score-text');
    const feedbackText = document.getElementById('feedback-text');
    const restartBtn = document.getElementById('restart-btn');

    // State Variables
    let questionsList = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let hasAnswered = false;

    // Initialize the app
    function init() {
        // Flatten all weeks into a single array
        const allQuestions = [];
        for (const week in quizData) {
            allQuestions.push(...quizData[week]);
        }
        
        // Shuffle everything
        questionsList = allQuestions.sort(() => Math.random() - 0.5);
        
        switchView(quizInfoView);
    }

    // Switch active view
    function switchView(viewElement) {
        startView.classList.remove('active');
        quizInfoView.classList.remove('active');
        quizView.classList.remove('active');
        resultView.classList.remove('active');
        
        viewElement.classList.add('active');
    }

    // Start Quiz
    startBtn.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        // reshuffle on restart
        questionsList = questionsList.sort(() => Math.random() - 0.5);
        totalQNum.innerText = questionsList.length;
        loadQuestion();
        switchView(quizView);
    });

    // Load Question
    function loadQuestion() {
        hasAnswered = false;
        nextBtn.disabled = true;
        nextBtn.innerText = "Next Question";
        
        const q = questionsList[currentQuestionIndex];
        currentQNum.innerText = currentQuestionIndex + 1;
        progressBar.style.width = `${((currentQuestionIndex) / questionsList.length) * 100}%`;
        
        questionText.innerText = `${currentQuestionIndex + 1}. ${q.question}`;
        
        optionsContainer.innerHTML = '';
        const letters = ['A', 'B', 'C', 'D'];
        
        q.options.forEach((opt, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            
            const letterSpan = document.createElement('span');
            letterSpan.className = 'option-letter';
            letterSpan.innerText = letters[index];
            
            const textSpan = document.createElement('span');
            textSpan.innerText = opt;
            
            optionDiv.appendChild(letterSpan);
            optionDiv.appendChild(textSpan);
            
            optionDiv.onclick = () => selectOption(index, optionDiv);
            optionsContainer.appendChild(optionDiv);
        });
        
        if (currentQuestionIndex === questionsList.length - 1) {
            nextBtn.innerText = "Finish Quiz";
        }
    }

    // Select an Option
    function selectOption(selectedIndex, optionDiv) {
        if (hasAnswered) return;
        hasAnswered = true;
        
        const q = questionsList[currentQuestionIndex];
        const optionsDivs = optionsContainer.querySelectorAll('.option');
        
        // Mark all as disabled
        optionsDivs.forEach(div => div.classList.add('disabled'));
        
        // Check Correctness
        if (selectedIndex === q.answer) {
            optionDiv.classList.add('correct');
            score++;
        } else {
            optionDiv.classList.add('incorrect');
            // Highlight the correct one
            optionsDivs[q.answer].classList.add('correct');
        }
        
        // Enable Next Button
        nextBtn.disabled = false;
    }

    // Next Button Click
    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questionsList.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    // Show Results
    function showResults() {
        progressBar.style.width = '100%';
        scoreText.innerText = `${score}/${questionsList.length}`;
        
        let percentage = (score / questionsList.length) * 100;
        if (percentage === 100) {
            feedbackText.innerText = "Perfect! Outstanding knowledge.";
        } else if (percentage >= 70) {
            feedbackText.innerText = "Great job! You have a solid understanding.";
        } else if (percentage >= 40) {
            feedbackText.innerText = "Good effort. Review the material and try again.";
        } else {
            feedbackText.innerText = "Keep studying! You'll get it next time.";
        }
        
        switchView(resultView);
    }

    // Restart Quiz for same week
    restartBtn.addEventListener('click', () => {
        init(); // reshuffles
        startBtn.click();
    });

    // Start
    init();
});
