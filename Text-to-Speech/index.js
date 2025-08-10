const speakBtn = document.getElementById("speakBtn");
const textInput = document.getElementById("textInput");
const message = document.getElementById("message");

speakBtn.addEventListener("click", () => {
  const text = textInput.value.trim();

  if (!text) {
    message.textContent = "Please enter some text to speak.";
    return;
  }

  message.textContent = "";

  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  } else {
    message.textContent = "Sorry, your browser does not support Speech Synthesis.";
  }
});
