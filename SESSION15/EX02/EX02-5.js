let characters = ['T', '-', 'u', 't', '-', 'o', 'r', 'i', '-', 'a', 'l',];

console.log(`Mảng đã cho là ${characters}`);

for (let i = 0; i < characters.length; i++) {
    let found = characters[i];
    if (found === '-') {
        characters[i] = '_';
    }
}

console.log(`Mảng sau khi thay thế: ${characters}`);