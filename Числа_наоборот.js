let number = prompt("Введите число: ")
let reverse = ""

for (let i = number.length - 1; i >= 0; i--) {
    reverse += number[i]
}

console.log(`Число в обратном порядке: ${reverse}`)