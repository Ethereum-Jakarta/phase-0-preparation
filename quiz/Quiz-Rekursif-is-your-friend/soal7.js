/*
  PARSE NUMBER
  Parse Number adalah sebuah fungsi untuk memecah atau menguraikan suatu angka. Fungsi akan
  menerima parameter berupa angka dan keluaran berupa string uraian angka.

  EXAMPLE
  INPUT: 4321
  OUTPUT: 4000+300+20+1

  RULES:
  1. Wajib menggunakan rekursif!
  2. Tidak boleh menambahkan parameter dan function baru
*/

function parseNumber(equation) {
    let strNum = String(equation);
    if (strNum.length === 1) return strNum;

    let firstNum = strNum[0];
    let zeroLength = firstNum + '0'.repeat(strNum.slice(1).length)
    let rest = strNum.slice(1);

    if (rest === '0') return String(equation);

    return zeroLength + '+' + parseNumber(rest);
};

console.log(parseNumber(3333)) // 3000+300+30+3  // 3000 + 300 + 30 + 3
console.log(parseNumber(90)) // 90
console.log(parseNumber(2333)) // 2000+300+30+3