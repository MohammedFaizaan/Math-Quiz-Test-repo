"use strict";
//Global variables
let setRange = 10; //Default range
let a = Math.floor(Math.random() * setRange) + 1; //Random a value
let b = Math.floor(Math.random() * setRange) + 1; //Random b value
let systemAnswer = a + b; //Result of a and b
let setOperator = "+"; //Set default operator as '+'
const victSFX = document.getElementById("victorySound"); //setting victory audio variable
const failSFX = document.getElementById("failSound"); //setting fail audio variable
let display = document.getElementById("display");
const boxType = document.getElementById("box1");
function displayNew(text) {
    if (display) {
        display.innerHTML = text; //Display the output
    }
}
console.log("Systems answer is:" + systemAnswer);
displayNew(`${a} ${setOperator} ${b} = ?`);
//random number generator for a and b
function randomNumber() {
    a = Math.floor(Math.random() * setRange) + 1;
    b = Math.floor(Math.random() * setRange) + 1;
    if (setOperator == "+") {
        systemAnswer = a + b;
    }
    else if (setOperator == "-") {
        systemAnswer = a - b;
    }
    else if (setOperator == "*") {
        systemAnswer = a * b;
    }
    else if (setOperator == "/") {
        systemAnswer = Number((a / b).toFixed(2));
    }
    else {
        return;
    }
    console.log(`Systems answer is : ${systemAnswer}`);
    displayNew(`${a} ${setOperator} ${b} = ?`);
}
//easy mode
let oneDigitType = document.getElementById("oneDigit");
if (oneDigitType) {
    oneDigitType.addEventListener("click", () => {
        setRange = 10;
        randomNumber();
    });
}
//hard mode
let twoDigitType = document.getElementById("twoDigit");
if (twoDigitType) {
    twoDigitType.addEventListener("click", () => {
        setRange = 100;
        randomNumber();
    });
}
//apply button functions
let Btn = document.getElementById("applyBtn");
if (Btn) {
    Btn.addEventListener("click", () => {
        let textAnswerType = document.getElementById("textAnswer");
        let cleanInput = textAnswerType.value.trim();
        if (cleanInput === "") {
            console.log("Yeah, buddy. You can't. Type something");
            return;
        }
        let userResult = Number(cleanInput);
        // Edge case: Protect against users typing letters or emojis instead of numbers
        if (isNaN(userResult)) {
            console.log("That's not a valid number.");
            return;
        }
        console.log("Its running this");
        if (systemAnswer == userResult) {
            displayNew(`${a} ${setOperator} ${b} = ${userResult} ✔`);
            if (victSFX) {
                victSFX.play();
            }
            if (boxType) {
                boxType.style.backgroundColor = "rgba(9, 111, 11, 0.4)";
                setTimeout(() => {
                    randomNumber();
                    boxType.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
                }, 1500);
            }
            console.log("Pass");
        }
        else {
            displayNew(`${a} ${setOperator} ${b} = ${userResult} ❌ (Correct answer is: ${systemAnswer})`);
            if (failSFX) {
                failSFX.play();
            }
            if (boxType) {
                boxType.style.backgroundColor = "rgba(111, 9, 9, 0.4)";
                setTimeout(() => {
                    boxType.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
                }, 1500);
            }
            console.log("Fail");
        }
    });
}
//Reset button
const resetButton = document.getElementById("resetBtn");
if (resetButton) {
    resetButton.addEventListener("click", () => {
        randomNumber();
        displayNew(`${a} ${setOperator} ${b} = ?`);
    });
}
//Addition operator
const addModeType = document.getElementById("addMode");
if (addModeType) {
    addModeType.addEventListener("click", () => {
        setOperator = "+";
        displayNew(`${a} ${setOperator} ${b} = ?`);
        systemAnswer = a + b;
        console.log("Operator says, Systems answer is:" + systemAnswer);
    });
}
//Subtraction operator
const subModeType = document.getElementById("subMode");
if (subModeType) {
    subModeType.addEventListener("click", () => {
        setOperator = "-";
        displayNew(`${a} ${setOperator} ${b} = ?`);
        systemAnswer = a - b;
        console.log("Operator says, Systems answer is:" + systemAnswer);
    });
}
//Multiplication operator
const multModeType = document.getElementById("multMode");
if (multModeType) {
    multModeType.addEventListener("click", () => {
        setOperator = "*";
        displayNew(`${a} ${setOperator} ${b} = ?`);
        systemAnswer = a * b;
        console.log("Operator says, Systems answer is:" + systemAnswer);
    });
}
//Division operator
const divModeType = document.getElementById("divMode");
if (divModeType) {
    divModeType.addEventListener("click", () => {
        setOperator = "/";
        displayNew(`${a} ${setOperator} ${b} = ?`);
        systemAnswer = Number((a / b).toFixed(2));
        console.log("Operator says, Systems answer is:" + systemAnswer);
    });
}
