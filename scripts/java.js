let humanScore = 0, computerScore = 0;
let game = true;



function getComputerChoice() {
    const randomNumber = Math.floor((Math.random() * 3) + 1);
  
    switch(randomNumber) {
        case 1:
            return "rock";
        case 2:
            return "paper";
            
        case 3:
            return "scissors";
            
    }
}

function getHumanChoice() {
    const choice = prompt("Please Enter Rock, Paper, or Scissors");

    const modForComparison = choice.toLocaleLowerCase();

    return modForComparison;
}

function playRound() {
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();


    if (
        (computerChoice == "paper" && humanChoice =="scissors") ||
        (computerChoice == "rock" && humanChoice == "paper") ||
        (computerChoice == "scissors" && humanChoice == "rock")
    ) {
            humanScore += 1;
            console.log(`Computer chose ${computerChoice} you chose ${humanChoice}! You Win!!!`)
    } else if (
        (computerChoice == "rock" && humanChoice == "scissors") ||
        (computerChoice == "paper" && humanChoice == "rock") ||
        (computerChoice == "scissors" && humanChoice == "paper")
    ) {
            computerScore += 1;
            console.log(`Computer chose ${computerChoice} you chose ${humanChoice}. Sorry. You Lost!`)
    } else if (
        (computerChoice == humanChoice)
    ) {
        console.log(`You both chose ${humanChoice}! Tie Game!`);
    } else {
        console.log(`I dont think ${humanChoice} is in the game`);
    }
}

    while (game) {
        playRound();
        
        alert(`Computer scored ${computerScore} You Scored ${humanScore}`);

        let restart = prompt("Do you want to continue Yes/No");

        if (restart.toLowerCase() == "yes" || restart.toLowerCase() == "y" ) {
            game = true;
        } else {
            game = false;
        }
}