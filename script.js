const rollingResult = document.getElementById("result");
const rollingBtn = document.getElementById("rolle");

function rolleDice(){
    const randomNumber = Math.floor((Math.random() * 6) + 1);
    rollingResult.textContent = `You rolled ${randomNumber} 🎲`;
}
rollingBtn.addEventListener("click" , rolleDice );