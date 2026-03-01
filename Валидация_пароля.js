function checkPassword() {
    let password = prompt("Придумайте пароль: ")

    const length = password.length >= 6 && password.length <= 20
    const number = /\d/.test(password)
    const letter = /[A-Z]/.test(password)
    const symbol = /[!@#$%^&*]/.test(password)

    if (length && number && letter && symbol) {
        console.log("Пароль надёжный")
    }
    else {
        console.log("Пароль слабый")
    }
}

checkPassword()