let number = prompt("Введите число: ")
let symbol = prompt("Введите символ-разделитель: ")

let sum = number.split("").join(symbol)
console.log(`Ваше число с символом-разделителем: ${sum}`)