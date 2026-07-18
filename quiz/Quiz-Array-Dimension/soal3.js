/*
Minimum Distance Between Greatest Element

Diberikan sebuah function minDistanceBetweenGreatest yang menerima sebuah parameter array of number. Dimana array tersebut akan memiliki nilai terbesar yang kemunculannya bisa lebih dari satu kali. Tentukan minimum jarak antara nilai terbesar satu ke nilai terbesar lainnya.

Contoh 1:
Input : [ 3, 5, 2, 3, 5, 3, 5 ]
Output : 2

Karena nilai terbesar dari array tersebut adalah 5 dan indeksnya adalah 1, 4 dan 6
- indeks 1 ke indeks 4, jaraknya adalah 3
- indeks 4 ke indeks 6, jaraknya adalah 2 

Jadi minimum jarak adalah 2

Contoh 2:
Input : [ 1, 1, 1, 1, 1, 1 ]
Output : 1


Karena nilai terbesar dari array tersebut adalah 1 dan indeksnya adalah 0, 1, 2, 3, 4 dan 5
- indeks 0 ke indeks 1, jaraknya adalah 1
- indeks 1 ke indeks 2, jaraknya adalah 1
- indeks 2 ke indeks 3, jaraknya adalah 1
- indeks 3 ke indeks 4, jaraknya adalah 1
- indeks 4 ke indeks 5, jaraknya adalah 1

Jadi minimum jarak adalah 1

RULE:
 - Dilarang menggunakan .map, .filter dan .reduce

*/

function minDistanceBetweenGreatest(arr) {
  // your code here
  let result = 0;

  // tentukan angka terbesarnya terlebih dahulu
  let angkaTerbesar = null;
  for (let i = 0; i < arr.length; i++) {
    if (!angkaTerbesar) {angkaTerbesar = angkaTerbesar = arr[i]; continue;}
    if (angkaTerbesar < arr[i]) angkaTerbesar = arr[i];
  }

  // kumpulkan 
  const urutanIndexAngkaTerbesar = [];
  for (let g = 0; g < arr.length; g++) {
    if (arr[g] === angkaTerbesar) urutanIndexAngkaTerbesar.push(g);
  }

  let minDistance = 0;
  for (let j = 0; j < urutanIndexAngkaTerbesar.length; j++) {
    // jika sudah diujung maka stop perulangannya
    if (j === (urutanIndexAngkaTerbesar.length - 1)) break;
    
    let jarak = Math.abs(urutanIndexAngkaTerbesar[j] - (urutanIndexAngkaTerbesar[j + 1]));
    if (!minDistance) {minDistance = jarak; continue;}
    if (minDistance > jarak) {minDistance = jarak;}
  }
  result = minDistance;
  
  return result;
}

console.log(minDistanceBetweenGreatest([3, 5, 2, 3, 5, 3, 5])); //2
console.log(minDistanceBetweenGreatest([1, 1, 1, 1, 1, 1])); //1
console.log(minDistanceBetweenGreatest([7, 8, 5, 2, 1, 1])); //0