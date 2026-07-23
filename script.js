/* RPS GAME LOGIC */

const rpsForm = document.querySelector("#rps-form");
// variable for the UI display spot
const resultDisplay = document.querySelector("#result-display");

const getComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
};

const playRound = (event) => {
  event.preventDefault();

  const userChoice = document.querySelector("#user-choice").value;
  const computerChoice = getComputerChoice();

  let winner = "";

  if (userChoice === computerChoice) {
    winner = "It is a tie!";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    winner = "You win!!";
  } else {
    winner = "Computer wins!";
  }

  // show in console for the assignment requirement
  console.log("User choice: " + userChoice);
  console.log("Computer choice: " + computerChoice);
  console.log("Winner: " + winner);

  // update the UI so the user can see it
  resultDisplay.innerHTML = `
    <h3>${winner}</h3>
    <p>You chose: <strong>${userChoice}</strong></p>
    <p>Computer chose: <strong>${computerChoice}</strong></p>
  `;
};

rpsForm.addEventListener("submit", playRound);
