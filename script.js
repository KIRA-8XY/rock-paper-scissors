let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){

    const choice = Math.floor(Math.random() * 3);
    if (choice === 0){
        return 'rock';
    } else if (choice === 1){
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice(){
    let humanInput = prompt('One, two, three, shoot!');
    return humanInput;
}

function playGame(){

    if (humanScore === 5){
        results.textContent = "You won the game!";
    } else if (computerScore === 5) {
        results.textContent = 'The computer won the game.';
    }


}

function playRound(humanChoice){
        if (humanScore >= 5 || computerScore >= 5){
            return;
        }

        humanChoice = humanChoice.toLowerCase();
        const computerChoice = getComputerChoice();

        if (humanChoice === computerChoice) {
            results.textContent = "It's a tie!";
        } else if ((humanChoice === 'paper' && computerChoice === 'rock') || (humanChoice === 'scissors' && computerChoice === 'paper') || (humanChoice === 'rock' && computerChoice === 'scissors')){
            humanScore++;
            results.textContent = 'You win!';
        } else {
            computerScore++;
            results.textContent = 'You lose.';
        }
        scores.textContent = `Your score: ${humanScore}; Computer's score: ${computerScore}`;
        playGame()
    }


const rockButton = document.querySelector('#rockButton');
const paperButton = document.querySelector('#paperButton');
const scissorsButton = document.querySelector('#scissorsButton');

rockButton.addEventListener('click', () => playRound('rock'));
paperButton.addEventListener('click', () => playRound('paper'));
scissorsButton.addEventListener('click', () => playRound('scissors'));

const results = document.querySelector('#results');
const scores = document.querySelector('#scores');

