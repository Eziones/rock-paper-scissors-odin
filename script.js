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
      computerScore++
    } else if (computerChoice === 'scissors') {
      console.log('You win! Rock beats Scissors')
      humanScore++
    } else {
      console.log("Draw !")
    }
  } else if (move === "paper") {
    if (computerChoice === 'scissors') {
      console.log('You lose! Scissors beat Paper')
      computerScore++
    } else if (computerChoice === 'rock') {
      console.log('You win! Paper beats Rock')
      humanScore++
    } else {
      console.log("Draw !")
    }
  } else if (move === "scissors") {
    if (computerChoice === 'rock') {
      console.log('You lose! Rock beats Scissors')
      computerScore++
    } else if (computerChoice === 'paper') {
      console.log('You win! Scissors beat Paper')
      humanScore++
    } else {
      console.log("Draw !")
    }
  }
}

const playGame = () => {
  for (let i = 0; i < 5; i++) {
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();
    playRound(humanChoice, computerChoice)
  }

  if(humanScore > computerScore) {
    console.log('You win!')
  } else if (humanScore < computerScore) {
    console.log('You lose!');
  } else {
    console.log('It\'s a draw !');
  }
  console.log('----------------------------------')
  console.log('Final Score:')
  console.log('You ' + humanScore + ' - ' + computerScore + ' Computer')
}

// const computerChoice = 'scissors';

// playRound(humanChoice, computerChoice);

playGame()