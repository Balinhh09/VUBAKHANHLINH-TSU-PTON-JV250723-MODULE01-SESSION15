let numbers = [77, 84, 91, 98, 5, 12, 19, 26, 33, 40];
let maxNumber = numbers[0];
let maxIndex = 0;

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxNumber) {
        maxNumber = numbers[i];
        maxIndex = i;
    }
}

console.log("Mảng đã cho:", numbers);
console.log(`Phần tử lớn nhất trong mảng là: ${maxNumber}`);
console.log(`Vị trí của phần tử đó là: ${maxIndex}`);