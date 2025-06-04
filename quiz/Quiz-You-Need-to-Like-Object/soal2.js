/*
=========
HACKATHON
=========

[INSTRUCTION]
Buatlah suatu aplikasi untuk membuat catatan ekonomi.

[EXAMPLE]
"bank account sudah disediakan"

input: [['Jeff Bezos+5%', 'Larry Page+10%', 'Jeff Bezos-3%'], ['Larry Page+2%', 'Larry Page-1%']]
process:
  bank account => deposit atas nama Jeff Bezos ditambah 5%, menjadi 105000
  bank account => deposit atas nama Larry Page ditambah 10%, mejadi  104500
  bank account => deposit atas nama Jeff Bezos dikurangi 3%, mejadi 101850
  ...dst
output:
  [
    { name: 'Jeff Bezos', deposit: 105000, owner: 'Amazon' },
    { name: 'Larry Page', deposit: 104500, owner: 'Google' },
    { name: 'Jeff Bezos', deposit: 101850, owner: 'Amazon' },
    { name: 'Larry Page', deposit: 106590, owner: 'Google' },
    { name: 'Larry Page', deposit: 105524.1, owner: 'Google' }
  ]

[RULES]
- Dilarang menggunakan .indexOf(), .split(), .filter(), .map(), dan .slice()
*/

function economyChangeSummary(tradeActivity) {
  let duitJeff = 100000
  let duitLarry = 95000
  let duitJack = 90000

  let res = [];
  let trAct = tradeActivity;
  for (let i = 0; i < trAct.length; i++) {
    for (let j = 0; j < trAct[i].length; j++) {
      let temp = '';
      let obj = {};
      for (let k = 0; k < trAct[i][j].length; k++) {
        if (trAct[i][j][k] === '+' || trAct[i][j][k] === '-') {
          obj.name = temp;
          temp = '';
        }
        if (trAct[i][j][k] === '%') {
          if (obj.name === 'Jeff Bezos') {
            let hasil = duitJeff * (temp / 100);
            obj.deposit = duitJeff + hasil;
            duitJeff = obj.deposit;
            obj.owner = 'Amazon';
            res.push(obj);
          }
          if (obj.name === 'Larry Page') {
            let hasil = duitLarry * (temp / 100);
            obj.deposit = duitLarry + hasil;
            duitLarry = obj.deposit;
            obj.owner = 'Google'; 
            res.push(obj);
          }
          if (obj.name === 'Jack Ma') {
            let hasil = duitJack * (temp / 100);
            obj.deposit = duitJack + hasil;
            duitJack = obj.deposit;
            obj.owner = 'Alibaba';
            res.push(obj);
          }
        }
        temp += trAct[i][j][k];
      }
    }
  }
  return res;
}


console.log(economyChangeSummary([
  ['Jeff Bezos+5%', 'Larry Page+10%', 'Jeff Bezos-3%'],
  ['Larry Page+2%', 'Larry Page-1%'],
  ['Jack Ma+4%'],
  ['Larry Page-8%', 'Jack Ma+20%', 'Jeff Bezos-3%', 'Jeff Bezos+8%']
]));
/* 
  [ { name: 'Jeff Bezos', deposit: 105000, owner: 'Amazon' },
  { name: 'Larry Page', deposit: 104500, owner: 'Google' },
  { name: 'Jeff Bezos', deposit: 101850, owner: 'Amazon' },
  { name: 'Larry Page', deposit: 106590, owner: 'Google' },
  { name: 'Larry Page', deposit: 105524.1, owner: 'Google' },
  { name: 'Jack Ma', deposit: 93600, owner: 'Alibaba' },
  { name: 'Larry Page', deposit: 97082.172, owner: 'Google' },
  { name: 'Jack Ma', deposit: 112320, owner: 'Alibaba' },
  { name: 'Jeff Bezos', deposit: 98794.5, owner: 'Amazon' },
  { name: 'Jeff Bezos', deposit: 106698.06, owner: 'Amazon' } ]
*/
console.log("==============================================================================");

console.log(economyChangeSummary([
  ['Jeff Bezos-10%']
]))
/*
  [ { name: 'Jeff Bezos', deposit: 90000, owner: 'Amazon' } ]
*/