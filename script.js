console.log("Selamat Datang di Permainan Batu Kertas Gunting!!");

let humanScore = 0;
let computerScore = 0;

function GetComputerChoice() {
    let computer = Math.floor(Math.random() * 3);
    if (computer === 0) {
        return "batu";
    } else if (computer === 1) {
        return "kertas";
    } else {
        return "gunting";
    }
}

function GetHumanChoice() {
    let human = prompt("Masukan Pilihan Mu (Batu, Kertas, Gunting)").toLowerCase();
    if (human !== "batu" || human !== "kertas" || human !== "gunting") {
        console.log(`Pilihan kamu adalah ${human}`)
    }
    return human;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice === "batu" & computerChoice === "batu") {
        console.log("seimbang!");
    } else if (humanChoice === "batu" & computerChoice === "kertas") {
        computerScore++;
        console.log("Kamu Kalah!");
    } else if (humanChoice === "batu" & computerChoice === "gunting") {
        humanScore++;
        console.log("Kamu Menang");
    } else if (humanChoice === "kertas" & computerChoice === "batu") {
        humanScore++;
        console.log("Kamu Menang");
    } else if (humanChoice === "kertas" & computerChoice === "kertas") {
        console.log("Seimbang!");
    } else if (humanChoice === "kertas" & computerChoice === "gunting") {
        computerScore++;
        console.log("Kamu Kalah");
    } else if (humanChoice === "gunting" & computerChoice === "batu") {
        computerScore++;
        console.log("kamu Kalah");
    } else if (humanChoice === "gunting" & computerChoice === "kertas") {
        humanScore++;
        console.log("Kamu menang");
    } else if (humanChoice === "gunting" & computerChoice === "gunting") {
        console.log("Seimbang!");
    }
    console.log("------------------------------------------");
    console.log(`curent score - You: ${humanScore}, computer : ${computerScore}`);
    console.log("------------------------------------------");
}

for (let i = 1; i <= 5; i++) {
    const humanSelection = GetHumanChoice();
    const computerSelection = GetComputerChoice();
    console.log(`Round ${i} of 5: `);
    playRound(humanSelection, computerSelection);
}

if (humanScore > computerScore){
    console.log("you won!");
} else if(humanScore < computerScore){
    console.log("you lose!");
}else {
    console.log("seimbang!");
}