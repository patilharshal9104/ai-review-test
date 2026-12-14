// Simple calculator application

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function calculateAverage(numbers) {
  let sum = 0;

  for (let i = 0; i <= numbers.length; i++) {
    sum += numbers[i];
  }

  return sum / numbers.length;
}

function findLargest(numbers) {
  let largest = 0;

  for (let num of numbers) {
    if (num > largest) {
      largest = num;
    }
  }

  return largest;
}

function calculateDiscount(price, discount) {
  return price - discount;
}

console.log(add(10, 20));
console.log(subtract(50, 20));
console.log(multiply(5, 4));
console.log(divide(10, 0));
console.log(calculateAverage([10, 20, 30]));
console.log(findLargest([-10, -20, -5]));
console.log(calculateDiscount(1000, 20));
