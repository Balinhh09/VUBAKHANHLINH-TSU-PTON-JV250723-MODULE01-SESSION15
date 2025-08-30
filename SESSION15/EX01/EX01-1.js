let numbers = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70];
let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] >= 10) {
        count++;
    }
 }

console.log(`Mảng đã cho: [${numbers.join(', ')}]`);
console.log(`Có ${count} số nguyên lớn hơn hoặc bằng 10.`);