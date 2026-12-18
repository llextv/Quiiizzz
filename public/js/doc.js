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
  button.addEventListener("click", () => {
    textbox.select();
    document.execCommand("copy");
  })
})