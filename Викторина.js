let counter = 0

let questionCapital = prompt("Столица франции ?")
if (questionCapital === "Париж") {
    counter++
}

let questionNumber = prompt("2 + 2 ?")
if (questionNumber === "4") {
    counter++
}

let questionColor = prompt("Цвет неба ?") 
if (questionColor === "Голубой" || questionColor === "Синий") {
    counter++
}

console.log(`Вы набрали ${counter} из 3 верных ответов`)