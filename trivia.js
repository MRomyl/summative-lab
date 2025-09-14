const readline = require('readline');

const questions = [
  {
    question: "What is the capital of France?",
    options: ["A: Paris", "B: London", "C: Berlin", "D: Rome"],
    answer: "A"
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["A: Earth", "B: Mercury", "C: Venus", "D: Mars"],
    answer: "B"
  }
];

let score = 0;
let currentQuestion = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion() {
  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];
    console.log(`\n${q.question}`);
    q.options.forEach(option => console.log(option));

    // Timer: 10 seconds per question
    const timer = setTimeout(() => {
      console.log("\nTime's up!");
      currentQuestion++;
      askQuestion();
    }, 10000);

    rl.question("Your answer: ", (answer) => {
      clearTimeout(timer);
      if (answer.toUpperCase() === q.answer) {
        console.log("Correct!");
        score++;
      } else {
        console.log(`Incorrect! The correct answer was ${q.answer}`);
      }
      currentQuestion++;
      askQuestion();
    });
  } else {
    console.log(`\nQuiz Over! Your score: ${score}/${questions.length}`);
    rl.close();
  }
}

// Start game
console.log("Welcome to the CLI Trivia Game!");
askQuestion();
