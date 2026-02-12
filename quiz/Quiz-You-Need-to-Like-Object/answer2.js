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
  let duitJeff = 100000;
  let duitLarry = 95000;
  let duitJack = 90000;

  const fomattedTransactions = [];
  for (let lad of tradeActivity) {
    for (let trade of lad) {
      const transaction = { name: "", type: null, amount: "" };
      let found = false;
      for (char of trade) {
        if (char === "+" || char === "-") {
          transaction.type = "plus";
          found = true;
        }
        if (char === "-") {
          transaction.type = "minus";
          found = true;
        }
        if (found && char !== "-" && char !== "+" && char !== "%") {
          transaction.amount += char;
        }
        if (!found) {
          transaction.name += char;
        }
      }
      fomattedTransactions.push(transaction);
    }
  }

  const result = [];

  for (let transaction of fomattedTransactions) {
    const reciept = { name: transaction.name, deposit: 0, owner: null };
    if (transaction.name === "Jeff Bezos") {
      reciept.owner = "Amazon";
      if (transaction.type === "plus") {
        reciept.deposit = duitJeff +=
          duitJeff * (Number(transaction.amount) / 100);
      }
      if (transaction.type === "minus") {
        reciept.deposit = duitJeff -=
          duitJeff * (Number(transaction.amount) / 100);
      }
    }
    if (transaction.name === "Larry Page") {
      if (transaction.type === "plus") {
        reciept.deposit = duitLarry +=
          duitLarry * (Number(transaction.amount) / 100);
      }
      if (transaction.type === "minus") {
        reciept.deposit = duitLarry -=
          duitLarry * (Number(transaction.amount) / 100);
      }
    }
    if (transaction.name === "Jack Ma") {
      if (transaction.type === "plus") {
        reciept.deposit = duitJack +=
          duitJack * (Number(transaction.amount) / 100);
      }
      if (transaction.type === "minus") {
        reciept.deposit = duitJack -=
          duitJack * (Number(transaction.amount) / 100);
      }
    }
    result.push(reciept);
  }

  return result;
}

console.log(
  economyChangeSummary([
    ["Jeff Bezos+5%", "Larry Page+10%", "Jeff Bezos-3%"],
    ["Larry Page+2%", "Larry Page-1%"],
    ["Jack Ma+4%"],
    ["Larry Page-8%", "Jack Ma+20%", "Jeff Bezos-3%", "Jeff Bezos+8%"],
  ])
);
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
console.log(
  "=============================================================================="
);

console.log(economyChangeSummary([["Jeff Bezos-10%"]]));
/*
  [ { name: 'Jeff Bezos', deposit: 90000, owner: 'Amazon' } ]
*/
