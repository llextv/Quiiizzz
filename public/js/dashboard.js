
const buildQuiz = (code) => {
  try{
    let json = JSON.parse(code);
    
    localStorage.setItem("actualQuiz", JSON.stringify(json));
  }catch(error){
    return console.error(error);
  }
}

const startingQuiz = () => {
  try{
    let codeInput = document.getElementById("inputQuizzTxt");
    if(!codeInput) return console.error("Unable to config codeInput");

    let value = codeInput.value;

    buildQuiz(value);
    window.location.href = "index.html"
  }catch(error){
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let btnStart = document.getElementById("btnStart");
  if(!btnStart) return console.error("Unable to config btnStart");

  btnStart.addEventListener("click", () => {
    startingQuiz();
  })
});