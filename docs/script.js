let score = 0;
let currentQuestion = 0;

const points = document.getElementById("points");
const question = document.getElementById("question");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const start = document.getElementById("start");
const result = document.getElementById("result");

let questions = [];

fetch("questions.json")
  .then(res => res.json())
  .then(data => {
    questions = data;
  });

start.onclick = () => {
  score = 0;
  points.innerText = score;
  result.innerText = "";
  start.style.display = "none";

  questions.sort(() => Math.random() - 0.5);
  currentQuestion = 0;

  showQuestion();
};

function showQuestion() {

  if (currentQuestion >= questions.length) {
    question.innerText = "🎉 تۆ هەموو پرسیارەکانت وەڵام داوەتەوە.";
    btn1.style.display = "none";
    btn2.style.display = "none";
    result.innerText = "🏆 خاڵی کۆتایی: " + score;
    start.style.display = "block";
    start.innerText = "🔄 یارییەکی نوێ";
    return;
  }

  let q = questions[currentQuestion];

  question.innerText = q.question;

  btn1.innerText = q.options[0];
  btn2.innerText = q.options[1];

  btn1.onclick = () => checkAnswer(0);
  btn2.onclick = () => checkAnswer(1);
}

function checkAnswer(index){

  if(index === questions[currentQuestion].answer){

      score++;
      points.innerText = score;
      currentQuestion++;

      showQuestion();

  }else{

      alert("❌ وەڵامەکەت هەڵە بوو.\n\nخاڵەکانت سفر بوونەوە.");

      score = 0;
      points.innerText = score;

      currentQuestion = 0;

      questions.sort(() => Math.random() - 0.5);

      showQuestion();
  }

}
