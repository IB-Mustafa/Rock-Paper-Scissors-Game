let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")

let userScoreVal = document.querySelector("#user-score")
let compScoreVal = document.querySelector("#comp-score")

//Generate Computer Choice
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() *3);
  return options[randIdx];
}

//Draw Game
const drawGame = (userChoice) => {
  console.log("Game was draw!");
  msg.innerText = "Game was draw!";
  msg.style.backgroundColor = "blue";
}

//Show Winner Function
const showWinner = (userWin, userChoice, computerChoice) => {
  if (userWin === true){
    console.log ("Congratulations! You Win.");
    userScore++;
    userScoreVal.innerText = userScore;
    msg.innerText = `Congratulations! You Win. ${userChoice} beats ${computerChoice}`;
    msg.style.backgroundColor = "green";
  }
  else {
    console.log("Ah. You Lost! Try again. You've got this!");
    compScore++;
    compScoreVal.innerText = compScore;
    msg.innerText = `Ah. You Lost! Try again. ${computerChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
}

// Generate User Choice
const playGame = (userChoice) => {
console.log("User Choice =",userChoice);
// Gen Comp Choice f(x)
let computerChoice = genCompChoice();
console.log("Computer Choice =", computerChoice)

let userWin = true; 

if (userChoice === computerChoice)
{
  drawGame(userWin);
}
else { 
  if(userChoice === "rock"){
    userWin = computerChoice === "paper"? false : true;
  }
  else if(userChoice === "paper"){ 
    userWin = computerChoice === "scissors"? false : true;
  }
  if(userChoice === "scissors"){
    userWin = computerChoice === "rock"? false : true;
  }
showWinner(userWin, userChoice, computerChoice);
}
}


// Click event for user
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const userChoice = choice.getAttribute("id");
      playGame(userChoice);
    });
  });