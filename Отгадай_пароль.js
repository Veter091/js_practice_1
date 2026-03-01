const correctPassword = "1234"

for (let i = 1; i <= 3; i++) {
    let password = prompt("Введите пароль")

    if (password === correctPassword) {
        console.log("Доступ разрешён")
        break
    }
    else {
        console.log("Доступ запрещён")
    }
}