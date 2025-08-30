let numbers = [57, 64, 71, 78, 85, 92, 99, 6, 13, 20];
let inputNumber = +prompt("Mời nhập một số bất kỳ: ");
let found = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === inputNumber) {
        found = true;
        break;
    }
}

console.log(`Chuỗi số nguyên đã cho: ${numbers}`);

if (found) {
  console.log(`${inputNumber} is in the array`);
} else {
  console.log(`${inputNumber} is not in the array`);
}