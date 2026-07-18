/*
==================================
Array Mastery: Average Length Word
==================================
Nama:________
[INSTRUKSI]
Disediakan sebuah kalimat. Function averageLengthWord akan menerima satu parameter berupa string
yang berisikan kalimat tersebut, dan akan mendapatkan rata-rata jumlah huruf dari setiap kata,
kemudian mengembalikan nilai berupa array of string yang berisikan kata mana saja yang jumlahnya
sama dengan rata-rata jumlah kata.

NOTE:
 - Spasi tidak dihitung
 - Jika hasil rata-rata adalah desimal maka dibulatkan

[CONTOH]
input (kalimat): Do you want to become a great coder.
rata-rata panjang kata dalam kalimat: 3
output: ['you']

input (kalimat): You dont know what you have until you lose it!.
rata-rata panjang kata dalam kalimat: 4
output: ['dont', 'know', 'what', 'have', 'lose']
*/

function averageLengthWord(words) {
  //code here
  let result = [];
  let wordLengthHub = [];

  let newWords = words.split(" ");
  for (let i = 0; i < newWords.length; i++) {
    wordLengthHub.push(newWords[i].length);
  }

  let totalSum = 0;
  for (let j = 0; j < wordLengthHub.length; j++) {
    totalSum += wordLengthHub[j];
  }
  
  let averageWordLength = Math.round(totalSum / wordLengthHub.length);

  for (let g = 0; g < newWords.length; g++) {
    if (newWords[g].length === averageWordLength) result.push(newWords[g]);
  }
  
  return result;
}

console.log(averageLengthWord('Do you want to become a great coder ?')); // ['you']
console.log(averageLengthWord('You dont know what you have until you lose it!')); // [ 'dont','know','what','have','lose']
console.log(averageLengthWord('I am diligent')); // []