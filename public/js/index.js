let title;
let questions;
let indexQuestion;

let questionElement;
let resAElement;
let resBElement;
let resCElement;
let resDElement;

let resATextElement;
let resBTextElement;
let resCTextElement;
let resDTextElement;

let numberQuestionElement;
let score = 0;

const loadQuiz = () => {
  try{
    console.log("loadquiz");
    let quiz = localStorage.getItem("actualQuiz");
    if(!quiz) return window.location.href = "dashboard.html?error=QuizNotFound";
    console.log(quiz);

    let json = JSON.parse(quiz);
    if(!json) return window.location.href = "dashboard.html?error=UnableToParseQuiz";

    title = json.quizName;
    console.log(title);
    questions = json.questions;

    if(!title) return window.location.href = "dashboard.html?error=TitleNotFoundInQuiz";
    if(!(title.length > 0)) return window.location.href = "dashboard.html?error=QuestionsNotFound";
    
    indexQuestion = 0;
    let question = questions[indexQuestion];
    questionElement.innerText = question.question;
    resATextElement.innerText = question.response[0];
    resBTextElement.innerText = question.response[1];
    resCTextElement.innerText = question.response[2];
    resDTextElement.innerText = question.response[3];
    numberQuestionElement.innerText = indexQuestion + 1 + "/" + questions.length;
  }catch(error){
    return throwError(error);
  }
}

const lastQuestion = () => {
  alert("Thanks to have play to the quizz you haved finish this is your score: " + score + "/" + questions.length);
  window.location.href = "dashboard.html"
}

const loadNextQuestion = () => {
  indexQuestion++;
  numberQuestionElement.innerText = indexQuestion + 1 + "/" + questions.length;
  let question = questions[indexQuestion];
  if(!question) return lastQuestion();

  questionElement.innerText = question.question;
  resATextElement.innerText = question.response[0];
  resBTextElement.innerText = question.response[1];
  resCTextElement.innerText = question.response[2];
  resDTextElement.innerText = question.response[3];
}

const selectRes = (indexRes) => {
  try{
    if(indexRes < 0 || indexRes > 4) return console.error("IndexRes not found");
    
    let goodResponse = questions[indexQuestion].goodResponse;
    if(!String(goodResponse)) return console.error("Good response not found");

    if(goodResponse == indexRes) return sucessRes();

    return failRes();
  }catch(error){
    throwError(error);
  }
}

const throwError = (error) => {
  try{
    console.error(error);
    let errDesc = document.getElementById("errDesc");

    if(!errDesc || !errorMod) return console.error("ErrDesc & ErrorMod not found");

    errDesc.innerText = error;
    toggleErrModal();
  }catch(err){
    console.error(err);
  }
}

const toggleErrModal = () => {
  let errorMod = document.getElementById("errModal");
  errorMod.classList.toggle("hidden");
}

const sucessRes = async () => {
  try{
    score++;
    questionElement.classList.toggle("green");
    await setTimeout(() => {
      questionElement.classList.toggle("green");
      loadNextQuestion();
    }, 1000);
    
  }catch(error){
    throwError(error);
  }
}

const failRes = async () => {
  try{
    questionElement.classList.toggle("red");

    await setTimeout(() => {
      questionElement.classList.toggle("red");
      loadNextQuestion();
    }, 1000);
  }catch(error){
    throwError(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try{
    questionElement = document.getElementById("question");
    resAElement = document.getElementById("resA");
    resBElement = document.getElementById("resB");
    resCElement = document.getElementById("resC");
    resDElement = document.getElementById("resD");

    resATextElement = document.getElementById("resTxtA");    
    resBTextElement = document.getElementById("resTxtB");
    resCTextElement = document.getElementById("resTxtC");
    resDTextElement = document.getElementById("resTxtD");   
    numberQuestionElement = document.getElementById("numberQuestion"); 
    

    if(!numberQuestionElement || !questionElement || !resAElement || !resBElement || !resCElement || !resDElement) throw new Error("Elements not found");

    resAElement.addEventListener("click", () => selectRes(0));
    resBElement.addEventListener("click", () => selectRes(1));
    resCElement.addEventListener("click", () => selectRes(2));
    resDElement.addEventListener("click", () => selectRes(3));
    loadQuiz();
  }catch(error){
    throwError(error);
  }
})