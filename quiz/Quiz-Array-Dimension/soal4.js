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
  let banyakHuruf = 0;
  let banyakKata = 0;
  let res = [];
  for (let i = 0; i < words.length; i++) {
    let kondisi = words[i] === ' ';
    if (!kondisi) {
      banyakHuruf++;
    } 
    if (kondisi || words[i + 1] === undefined) {
      banyakKata++;
    }
  }
  
  const aver = Math.round(banyakHuruf/banyakKata);
  let kata = '';
  for (let i = 0; i < words.length; i++) {
    let kondisi = words[i] === ' ';
    if (!kondisi) {
      kata += words[i];
    }
    if ( (kondisi || words[i + 1] === undefined) ) {
      if (kata.length === aver) {
        res.push(kata); 
        kata = '';
      } else {
        kata = '';
      }
    }
  }
  return res;
}

console.log(averageLengthWord('Do you want to become a great coder ?')); // ['you']
console.log(averageLengthWord('You dont know what you have until you lose it!')); // [ 'dont','know','what','have','lose']
console.log(averageLengthWord('I am diligent')); // []