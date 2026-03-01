let symbol = prompt("Введите один символ")

if (symbol.length !== 1) {
    console.log("Вы ввели не один символ")
}
else if (symbol >= "0" && symbol <= "9") {
    console.log("Вы ввели цифру")
}
else if ((symbol >= "a" && symbol <= "z") || (symbol >= "A" && symbol <= "Z")) {
    console.log("Вы ввели букву")
}
else {
    console.log("Неизвестный символ")
}