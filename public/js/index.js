let title;
let questions;
let indexQuestion;

let questionElement;
let resAElement;
let resBElement;
let resCElement;
let resDElement;

const loadQuiz = () => {
  try{
    let quiz = localStorage.getItem(actualQuiz);
    if(!quiz) return window.location.href = "index.html?error=QuizNotFound";

    let json = JSON.parse(quiz);
    if(!json) return window.location.href = "index.html?error=UnableToParseQuiz";

    title = json.quizName;
    questions = json.questions;

    if(!title) return window.location.href = "index.html?error=TitleNotFoundInQuiz";
    if(!(title.length > 0)) return window.location.href = "index.html?error=QuestionsNotFound";
  }catch(error){
    return console.error(error);
  }
}

const loadNextQuestion = () => {
  let question = questions[indexQuestion];

  questionElement.innerText = question.question;
  resAElement.innerText = question[0];
  resBElement.innerText = question[1];
  resCElement.innerText = question[2];
  resDElement.innerText = question[3];
}

const selectRes = (indexRes) => {
  try{
    if(indexRes < 0 || indexRes > 4) return console.error(error);
    //view next
  }catch(error){
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try{
    questionElement = document.getElementById("question");
    resAElement = document.getElementById("resA");
    resBElement = document.getElementById("resB");
    resCElement = document.getElementById("resC");
    resDElement = document.getElementById("resD");

    if(!questionElement || !resAElement || !resBElement || !resCElement || !resDElement) throw new Error("Elements not found");

    loadQuiz();
  }catch(error){
    console.error(error);
  }
})