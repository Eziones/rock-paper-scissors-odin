let humanScore = 0
let computerScore = 0

const getComputerChoice = () => {
  const choice = Math.floor(Math.random() * 3)
  if (choice === 0) {
    return "rock"
  } else if (choice === 1) {
    return "paper"
  } else {
    return "scissors"
  }
}

const getHumanChoice = () => {
  return prompt('Choose your move !')
}


const playRound = (humanChoice, computerChoice) => {
  let move = humanChoice.toLowerCase()
  if (move === 'rock') {
    if (computerChoice === 'paper') {
      console.log('You lose! Paper beats Rock')
      return -1
    } else if (computerChoice === 'scissors') {
      console.log('You win! Rock beats Scissors')
      return 1
    } else {
      console.log("Draw !")
      return 0
    }
  } else if (move === "paper") {
    if (computerChoice === 'scissors') {
      console.log('You lose! Scissors beat Paper')
      return -1
    } else if (computerChoice === 'rock') {
      console.log('You win! Paper beats Rock')
      return 1
    } else {
      console.log("Draw !")
      return 0
    }
  } else if (move === "scissors") {
    if (computerChoice === 'rock') {
      console.log('You lose! Rock beats Scissors')
      return -1
    } else if (computerChoice === 'paper') {
      console.log('You win! Scissors beat Paper')
      return 1
    } else {
      console.log("Draw !")
      return 0
    }
  }
}

const computerChoice = getComputerChoice();
// const computerChoice = 'scissors';
const humanChoice = getHumanChoice();

playRound(humanChoice, computerChoice);