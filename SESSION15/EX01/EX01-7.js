let numbers = [-27, -34, 41, 48, 55, 62, -69, -76, -83, -90];

console.log(`Mảng ban đầu: ${numbers}`);

numbers.sort(function(a, b){return b - a});

console.log(`Mảng sắp xếp theo thứ tự giảm dần: ${numbers}`);