// task 1
let numbers = [1, 2, 3];

numbers[1] = 10;

console.log(numbers);

// task 2
let strings = ["one", "two", "three"];

strings.push("four");

console.log(strings);

// task 3
let nums = [5, 10, 15, 20];
let sum = 0;

for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
}

console.log(sum);

// task 4
let arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

// task 5
let words = ["apple", "banana", "cat", "orange", "grape"];

for (let i = 0; i < words.length; i++) {
  if (words[i].length > 5) {
    console.log(words[i]);
  }
}

// task 6
let numbers2 = [4, 12, 7, 25, 3, 18, 9, 30, 2, 15];

let max = numbers2[0];

for (let i = 1; i < numbers2.length; i++) {
  if (numbers2[i] > max) {
    max = numbers2[i];
  }
}

console.log(max);

// task 7
let numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers3.length; i++) {
  if (numbers3[i] % 2 === 0) {
    console.log(numbers3[i]);
  }
}
