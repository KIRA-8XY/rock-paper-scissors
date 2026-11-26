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

    if (humanScore > computerScore){
        console.log("You won the game!");
    } else if (computerScore > humanScore){
        console.log('The computer won the game.');
    } else {
        console.log('The game was a tie.');
    }

}

function playRound(humanChoice){

        humanChoice = humanChoice.toLowerCase();
        const computerChoice = getComputerChoice();

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if ((humanChoice === 'paper' && computerChoice === 'rock') || (humanChoice === 'scissors' && computerChoice === 'paper') || (humanChoice === 'rock' && computerChoice === 'scissors')){
            humanScore++;
            console.log('You win!');
        } else {
            computerScore++;
            console.log('You lose.');
        }
    }

playGame();

const rockButton = document.querySelector('#rockButton');
const paperButton = document.querySelector('#paperButton');
const scissorsButton = document.querySelector('#scissorsButton');

rockButton.addEventListener('click', () => playRound('rock'));
paperButton.addEventListener('click', () => playRound('paper'));
scissorsButton.addEventListener('click', () => playRound('scissors'));
