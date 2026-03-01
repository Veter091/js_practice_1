function checkNumber(number) {
  if (number >= 1 && number <= 100) {
    for (let i = 1; i <= number; i++) {
      if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
      } else if (i % 3 === 0) {
        console.log("Fizz");
      } else if (i % 5 === 0) {
        console.log("Buzz");
      } else {
        console.log("Ничего");
      }
    }
  } else {
    console.log("Вы ввели число не от 1 до 100");
  }
}

let number = Number(prompt("Введите число от 1 до 100"));
checkNumber(number)