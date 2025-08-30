let arr = ['C', 'o', 'p', 'y', '7', 'r', 'i', 'g', 'h', 't', '1', '9','2', '0', '5'];
let count = 0;

for (let i = 0; i < arr.length; i++) {
    let character = arr[i];
    if (!isNaN(parseInt(character)) && character !== ' ') {
        count++;
    }
}

console.log(`Mảng đã cho: ${arr}`)
console.log(`Trong mảng có ${count} ký tự số.`)