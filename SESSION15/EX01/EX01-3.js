let numbers = [47, 54, 61, 68, 75, 82, 89, 96, 3, 10];
let maxNumber = 0;
let sum = 0;

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > maxNumber) {
    maxNumber = numbers[i];
    }
}

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

let averageNumber = sum / numbers.length;

console.log("Mảng đã cho:", numbers);
console.log(`Giá trị lớn nhất trong mảng là: ${maxNumber}`);
console.log(`Giá trị trung bình của các phần tử là: ${averageNumber}`);