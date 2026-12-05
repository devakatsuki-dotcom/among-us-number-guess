const instructions = [
    "Welcome, Crewmate! Ready to test your luck and deduction skills?",
    "Your mission is to guess the secret number hidden within the given range.",
    "Enter your guess and use the character's hints to figure out the correct number.",
    "Easy Mode: You have 5 minutes to find the secret number.",
    "Medium Mode: You have 3 minutes to find the secret number.",
    "Hard Mode: You have only 1 minute to find the secret number.",
    "But beware! I may randomly lie about your guess.",
    "Whenever I lie, my body will turn red. Stay alert!",
    "A red body means the current hint is a lie. In that case, don't trust me!",
    "Guess the correct number before time runs out to win the game.",
    "Choose your difficulty, Crewmate, and may you win!"
];


const insbox = document.querySelector(".instructionBox")
const h4 = document.querySelector("h4");
const skip = document.querySelector(".skip");
const difficultyDropDown = document.querySelector(".difficultyDropDown");
const difficulty = document.querySelector("#difficulty");
const minute = document.querySelector(".minutes");
const second = document.querySelector(".seconds");
const userNumber = document.querySelector(".userNumber");
const resetBTN = document.querySelector("#resetGame");
let randomNumber;
let shouldLie;
let changeColor = false;
let active;

skip.addEventListener("click", function () {
    active = true;
})

function typeWriterEffect(sentence) {
    return new Promise((res, rej) => {
        // active = false;
        
        let i = 0;
        const interval2 = setInterval(() => {
            
            if (active) {
                clearInterval(interval2);
                document.querySelector(".skip").style.display = "none";
                res("TypingDoneSkipped");
                return;
            }
            if (i >= sentence.length) {
                clearInterval(interval2);
                res("TypingDone");
                return;
                
            }
            h4.textContent += sentence[i];
            i++;
        }, 75);
        
    })
}


function callInstructions() {
    return new Promise(async (res, rej) => {
        h4.innerHTML = "";
        setTimeout(async () => {
            document.querySelector(".skip").style.display = "block";
            for (const sentence of instructions) {
                const result = await typeWriterEffect(sentence);
                if (result == "TypingDone") {
                    await new Promise(resolve => {
                        setTimeout(() => {
                            h4.innerHTML = "";
                            resolve();
                        }, 2000);
                    });
                }
                else if (result == "TypingDoneSkipped") {
                    h4.innerHTML = "";

                    res("InstructionsDone");
                    return;

                }
            }
            res("InstructionsDone");
        }, 1500);

    });
}
function getValue() {
    return new Promise((res, rej) => {
        difficulty.addEventListener("change", () => {
            const diff = difficulty.value;
            res(diff);
        })
    })
}
function chooseGameMode() {
    return new Promise(async (res, rej) => {
        result = await callInstructions();
        insbox.style.display = "none";
        if (result == "InstructionsDone") {
            document.querySelector(".skip").style.display = "none";
            difficultyDropDown.classList.toggle("active");
            result = await getValue()
            if (result != "") {
                difficultyDropDown.classList.toggle("active");
                active = false;
                insbox.style.display = "flex";
                await new Promise(resolve => {
                    typeWriterEffect("Enjoy!!");
                    setTimeout(async () => {
                        
                        h4.innerHTML = "";
                        resolve();
                    }, 2000);
                })
                res(result);
            }
        }
    })
}




let totTime = 0;
let num;
function countDown(minutes, seconds) {
    return new Promise((res, rej) => {
        if (minutes >= 0 && seconds >= 0) {
            const interval3 = setInterval(() => {
                if (num === randomNumber) {
                    clearInterval(interval3);
                    res("Right Guess");
                    return;
                }
                if (seconds == 0 && minutes >= 1) {
                    minutes--;
                    seconds = 60;
                    
                }
                else if (seconds == 0 && minutes == 0) {
                    clearInterval(interval3);
                    res("Time's Up");
                    return;
                    
                }
                seconds--;
                totTime++;
                minute.textContent = minutes < 10 ? `0${minutes}` : minutes;
                second.textContent = seconds < 10 ? `0${seconds}` : seconds;
            }, 1000);
        }
        else {
            rej("Invalid inputs");
        }
    })
}
let totTries = 0;
let gameActive;
async function startGame() {
    gameActive = true;
    const result = await chooseGameMode();
    insbox.style.display = "flex";
    
    if (result == "easy") {
        minute.textContent = `05`
        randomNumber = Math.floor(Math.random() * 1001);
    }
    else if (result == "medium") {
        minute.textContent = `03`
        randomNumber = Math.floor(Math.random() * 10001);

    }
    else {
        minute.textContent = `01`
        randomNumber = Math.floor(Math.random() * 100001);
    }
    userNumber.classList.toggle("active");
    countDown(
        Number(minute.textContent),
        Number(second.textContent)
    ).then((res) => {
        if (res == "Right Guess") {
            gameActive = false;
        }
        else {
            gameActive = false;
            userNumber.classList.toggle("active");

            gameStatus("Lost", totTries);
            console.log("You Lost!!");
        }

    });
    userInputs();


}
async function userInputs() {




    while (gameActive && num != randomNumber) {

        shouldLie = Math.random() < 0.3;

        num = Number(await getUserNum());
        if (shouldLie) {
            changeColor = true;
            changeAmongUsColor();
            if (num < randomNumber) {
                h4.textContent = "Lower the number!";
            }
            else if (num > randomNumber) {
                h4.textContent = "Higher the number!";
            }
        }
        else {
            changeColor = false;
            changeAmongUsColor();
            if (num > randomNumber) {
                h4.textContent = "Lower the number!";
            }
            else if (num < randomNumber) {
                h4.textContent = "Higher the number!";
            }
        }
        totTries++;

        userNumber.value = "";

    }

    if (gameActive && num === randomNumber) {
        gameActive = false;
        userNumber.classList.toggle("active");
        gameStatus("Win", totTries);
        console.log("You won!");
    }
}

function gameStatus(status, tries) {
    const statusGame = status;
    const totalTries = tries;

    h4.innerHTML = `
        <h5> • You ${statusGame}!! •</h5>
        ${statusGame == "Win" ? `<h5> • Your num : ${num} •</h5>` : ""}
        <h5> • Correct num : ${randomNumber} •</h5>
        <h5> • Total time : ${totTime}s •</h5>
        <h5> • Total Tries : ${totalTries}. •</h5>
    `
    changeColor = false;
    changeAmongUsColor();
    resetBTN.style.display = "block";
}

function changeAmongUsColor() {
    if (changeColor) {
        document.querySelector(".bag").style.backgroundColor = "rgb(152, 0, 0)";
        document.querySelector(".body").style.backgroundColor = "rgb(255, 0, 0)";
        document.querySelector(".left").style.backgroundColor = "rgb(255, 0, 0)";
        document.querySelector(".right").style.backgroundColor = "rgb(255, 0, 0)";
    }
    else {
        document.querySelector(".bag").style.backgroundColor = "#32e7ff";
        document.querySelector(".body").style.backgroundColor = "#67e8f9";
        document.querySelector(".left").style.backgroundColor = "#67e8f9";
        document.querySelector(".right").style.backgroundColor = "#67e8f9";

    }

}

resetBTN.addEventListener("click", () => {
    changeColor = false;
    changeAmongUsColor();
    resetBTN.style.display = "none";
    location.reload();
})
function getUserNum() {
    return new Promise(resolve => {

        document.body.addEventListener("keydown", (event) => {
            if (event.key == "Enter") {
                resolve(userNumber.value);

            }
        })
    })

}


startGame();
