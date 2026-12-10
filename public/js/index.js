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
    resAElement.innerText = question.response[0];
    resBElement.innerText = question.response[1];
    resCElement.innerText = question.response[2];
    resDElement.innerText = question.response[3];

  }catch(error){
    return throwError(error);
  }
}

const loadNextQuestion = () => {
  let question = questions[indexQuestion];
  if(!question) return throwError("Last question");

  questionElement.innerText = question.question;
  resAElement.innerText = question.response[0];
  resBElement.innerText = question.response[1];
  resCElement.innerText = question.response[2];
  resDElement.innerText = question.response[3];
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

const sucessRes = () => {
  try{
    questionElement.classList.toggle("green");
    loadNextQuestion();
  }catch(error){
    throwError(error);
  }
}

const failRes = () => {
  try{
    questionElement.classList.toggle("red");
    loadNextQuestion();
  }catch(error){
    throwError(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try{
    questionElement = document.getElementById("question");
    resAElement = document.getElementById("resA");
    resAElement.addEventListener("click", () => selectRes(0));
    resBElement = document.getElementById("resB");
    resBElement.addEventListener("click", () => selectRes(1));
    resCElement = document.getElementById("resC");
    resCElement.addEventListener("click", () => selectRes(2));
    resDElement = document.getElementById("resD");
    resDElement.addEventListener("click", () => selectRes(3));

    if(!questionElement || !resAElement || !resBElement || !resCElement || !resDElement) throw new Error("Elements not found");

    loadQuiz();
  }catch(error){
    throwError(error);
  }
})