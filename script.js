let humanScore = 0
let computerScore = 0

const displayMessage = (message) => {
  messageElem.textContent = message
}

const displayScore = () => {
  scoreElem.textContent = 'You ' + humanScore + ' - ' + computerScore + ' Computer'
}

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

const playRound = (humanChoice, computerChoice) => {
  let move = humanChoice.toLowerCase()
  let message = ''

  if (move === 'rock') {
    if (computerChoice === 'paper') {
      message = 'You lose! Paper beats Rock'
      computerScore++
    } else if (computerChoice === 'scissors') {
      message = 'You win! Rock beats Scissors'
      humanScore++
    } else {
      message = "Draw !"
    }
  } else if (move === "paper") {
    if (computerChoice === 'scissors') {
      message = 'You lose! Scissors beat Paper'
      computerScore++
    } else if (computerChoice === 'rock') {
      message = 'You win! Paper beats Rock'
      humanScore++
    } else {
      message = "Draw !"
    }
  } else if (move === "scissors") {
    if (computerChoice === 'rock') {
      message = 'You lose! Rock beats Scissors'
      computerScore++
    } else if (computerChoice === 'paper') {
      message = 'You win! Scissors beat Paper'
      humanScore++
    } else {
      message = "Draw !"
    }
  }

  displayMessage(message)
}

const playGame = (humanChoice) => {
  playRound(humanChoice, getComputerChoice())

  displayScore()
  if (humanScore === 5 || computerScore === 5) {
    if (humanScore === 5) {
      displayMessage('You win the game !')
    } else if (computerScore === 5) {
      displayMessage('Computer wins the game !');
    }
    rockButton.disabled = true
    paperButton.disabled = true
    scissorsButton.disabled = true
  }
}

const rockButton = document.createElement('button');
const paperButton = document.createElement('button');
const scissorsButton = document.createElement('button');

rockButton.textContent = 'Rock'
paperButton.textContent = 'Paper'
scissorsButton.textContent = 'Scissors'

rockButton.addEventListener('click', () => {
  playGame('rock')
})

paperButton.addEventListener('click', () => {
  playGame('paper')
})

scissorsButton.addEventListener('click', () => {
  playGame('scissors')
})

document.body.appendChild(rockButton)
document.body.appendChild(paperButton)
document.body.appendChild(scissorsButton)

const messageElem = document.createElement('div')
document.body.appendChild(messageElem)

const scoreElem = document.createElement('div')
document.body.appendChild(scoreElem)

// const computerChoice = 'scissors';

// playRound(humanChoice, computerChoice);