
let waga = 70;

let wzrost = 175; // w centymetrach



let wzrostWMetrach = wzrost / 100;
let bmi1 = waga / (wzrostWMetrach * wzrostWMetrach)  ; // Problem 1: błędna kolejność
let bmi2 = waga / wzrostWMetrach ; // Problem 2: błędny wzór


let licznikPomiarow = 0;

licznikPomiarow++;

console.log("BMI:", bmi1, "Alternatywne BMI:", bmi2, "Pomiar nr:", licznikPomiarow++);