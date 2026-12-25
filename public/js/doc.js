document.addEventListener("DOMContentLoaded", () => {
  const textbox = document.getElementById("itemInput");
  if(!textbox) return;
  textbox.value = `{
    "quizName": "d",
    "questions": [
      {"question": "Rep A", "response": ["Reponse A", "Reponse B", "Reponse C", "Reponse D"], "goodResponse": 0},
      {"question": "Rep B", "response": ["Reponse A", "Reponse B", "Reponse C", "Reponse D"], "goodResponse": 1}
    ]
  }`;

  const button = document.getElementById("btnCopy");
  if(!button) return console.error("Button not found");
  button.addEventListener("click", () => {
    textbox.select();
    document.execCommand("copy");
  });

  const testBtn = document.getElementById("btnTest");
  if(!testBtn) return console.error("TestBtn not found");
  testBtn.addEventListener("click", () => {
    startingQuiz();
  })
});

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
    let codeInput = document.getElementById("itemInput");
    if(!codeInput) return console.error("Unable to config codeInput");

    let value = codeInput.value;

    buildQuiz(value);
    window.location.href = "index.html"
  }catch(error){
    console.error(error);
  }
}