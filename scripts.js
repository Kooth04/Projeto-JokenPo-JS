const resultado = document.querySelector(".result")
const humanScore = document.querySelector("#your-score")
const machineScore = document.querySelector("#machine-score")

let humanScoreNumber = 0
let machineScoreNumber = 0

const playHuman = (humanChoice) => {
    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ["rock", "paper", "scissors"]
    const random = Math.floor(Math.random() * 3)

    return choices[random]
}

const playTheGame = (human, machine) => {
    console.log(`Humano: ` + human + ` Máquina: ` + machine)

    if(human === machine){
        resultado.innerHTML = "Deu empate!"
        resultado.style.color = "#FFFFFF"
    } else if(human === "rock" && machine === "scissors" || 
        human === "paper" && machine === "rock" || 
        human === "scissors" && machine === "paper"){
            humanScoreNumber++
            humanScore.innerHTML = humanScoreNumber
            resultado.innerHTML = "Você ganhou!"
            resultado.style.color = "#FEF08A"
    } else{
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        resultado.innerHTML = "Você perdeu!"
        resultado.style.color = "#FECACA"
    }
}