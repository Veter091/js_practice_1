let str = prompt("Введите число: ")
let sum = 0

for (let i = 0; i < str.length; i++) {
    sum += Number(str[i]) 
}

console.log(`Сумма цифр числа: ${sum}`)