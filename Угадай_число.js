let randomNumber = Math.floor(Math.random() * 50) + 1
let difference = null
let attempt = false


for (let i = 1; i <= 7; i++) {
    let userNumber = Number(prompt("Попробуйте угадать число от 1 до 50. Введите ваше число: "))

    if (userNumber === randomNumber) {
        console.log("Вы угадали число!")
        attempt = true
        break
    }

    if (userNumber > randomNumber) {
        console.log("Ваше число больше загаданного")
    }
    else {
        console.log("Ваше число меньше загаданного")
    }

    let newDifference = Math.abs(userNumber - randomNumber)
    if (difference !== null) {
        if (newDifference < difference) {
            console.log("Ближе к загаданному числу")
        }
        else if (newDifference > difference) {
            console.log("Дальше от загаданного числа")
        }
        else {
            console.log("Так же далеко")
        }
    }
    difference = newDifference
}
if (attempt === false) {
    console.log("Попытки кончились")
}





