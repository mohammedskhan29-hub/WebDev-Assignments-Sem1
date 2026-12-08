
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Which language is primarily used to make web pages interactive?",
        answer: "javascript"
    },
    {
        question: "How many days are there in a week?",
        answer: "7"
    }
];

// Function to run the quiz
function runQuiz() {

    let score = 0;
    let attempted = 0;

    alert("Welcome to the 5 Questions Quiz!\nLet's test your knowledge.");

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}\n\n${quizQuestions[i].question}`
        );

        // Check if user clicks Cancel
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            break;
        }

        // Remove extra spaces and convert to lowercase
        let cleanAnswer = userAnswer.trim().toLowerCase();
        let correctAnswer = quizQuestions[i].answer.toLowerCase();

        // Check for empty input
        if (cleanAnswer === "") {
            alert("You didn't enter an answer!");
            alert("Correct answer: " + correctAnswer);
            attempted++;
            continue;
        }

        attempted++;

        // Check the answer
        if (cleanAnswer === correctAnswer) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert("Incorrect! ❌\nCorrect answer: " + correctAnswer);
        }
    }

    // Calculate percentage
    let percentage = (score / quizQuestions.length) * 100;

    // Display final result
    let message = "";

    if (attempted === 0) {
        message = "You didn't attempt any questions!";
    } else if (score === quizQuestions.length) {
        message = "Perfect score! Excellent work!";
    } else if (percentage >= 60) {
        message = "Good job! Keep it up!";
    } else {
        message = "Keep practicing. You can do better!";
    }

    alert(
        "QUIZ OVER!\n\n" +
        "Your Score: " + score + "/" + quizQuestions.length +
        "\nAttempted: " + attempted +
        "\nPercentage: " + percentage + "%" +
        "\n\n" + message
    );
}

// Start the quiz
runQuiz();
