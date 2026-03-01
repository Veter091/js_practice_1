function checkNumber(number) {
  if (number >= 1 && number <= 100) {
    if (number % 3 === 0 && number % 5 === 0) {
      console.log("FizzBuzz");
    } else if (number % 3 === 0) {
      console.log("Fizz");
    } else if (number % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log("Ничего");
    }
  } else {
    console.log("Вы ввели число не от 1 до 100");
  }
}


let number = Number(prompt("Введите число от 1 до 100"));
checkNumber(number)