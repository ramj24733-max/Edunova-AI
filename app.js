function askAI() {
    const input = document.getElementById("userInput");
    const answer = document.getElementById("answer");

    const question = input.value.trim();

    if (question === "") {
        answer.innerText = "Please type a question.";
        return;
    }

    answer.innerText = "Eiki is thinking...";

    setTimeout(() => {
        answer.innerText =
            "Hi! I am Eiki, your Edunova AI assistant. You asked: " + question;
    }, 800);
}
