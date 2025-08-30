let numbers = [87, -94, 1, 8, -15, -22, 29, 36, 43, -50];
let count = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < 0) {
        count++;
    }
}

console.log(`Chuỗi số đã cho: ${numbers}`);
console.log(`Có ${count} số nguyên âm trong chuỗi`);