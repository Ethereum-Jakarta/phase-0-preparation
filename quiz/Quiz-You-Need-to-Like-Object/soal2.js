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

function mySplits(data, separator = [], callback) {
    let newData = [];
    let theSeparator = null;

    let word = "";
    for (let i = 0; i < data.length; i++) {

        // cari separator yang ketemu duluan
        if (!theSeparator) {
            for (let j = 0; j < separator.length; j++) {
                const value = separator[j];
                
                if (data[i] === value) {
                    theSeparator = value;
                }
            }
        }
        
        if (data[i] === theSeparator) {
            newData = [...newData, word];
            word = "";
            continue;
        } else {
            word += data[i];
        }
    }

    newData = [...newData, word];
    word = "";
    
    if (callback) {
        return callback(newData, theSeparator)
    } else {   
        return newData;
    }
}

function makeTransaction(accounts, info) {
    // buat objek aksi yang rapi dari info mentah
    let action = mySplits(info, ['+', '-'], (newData, separator) => {
        let decimal = null;
        let percent = newData[1];
        let number = '';
        
        for (let i = 0; i < percent.length; i++) {
            const value = percent[i];

            if (percent.length - 1 === i) break;
            
            number += value;
        }

        number = +number;
        decimal = number / 100;
        
        return {
            name: newData[0],
            operation: separator,
            quantity: [percent, decimal]
        }
    });

    // cari akun dari pembuat aksi 
    let account = null;
    for (let i = 0; i < accounts.length; i++) {
        const the_account = accounts[i];
        
        if (action.name === the_account.name) {account = the_account; break;}
    }

    if (account === null) return "account not found";

    // hitung quantity
    let quantity = account.balance * action.quantity[1];
    
    // hitung deposit
    if (action.operation === "+") account.balance += quantity;
    if (action.operation === "-") account.balance -= quantity;

    return {
        name: account.name,
        deposit: account.balance,
        owner: account.owner
    };
}

function economyChangeSummary(tradeActivity) {
    let totalReport = [];
      
    let duitJeff = 100000
    let duitLarry = 95000
    let duitJack = 90000

    // list account
    const JeffAccount = {
      name: "Jeff Bezos",
      balance: duitJeff,
      owner: "Amazon"
    }
    const LarryAccount = {
      name: "Larry Page",
      balance: duitLarry,
      owner: "Google"
    }
    const JackAccount = {
      name: "Jack Ma",
      balance: duitJack,
      owner: "Alibaba"
    }

    const accounts = [JeffAccount, LarryAccount, JackAccount];

    for (let i = 0; i < tradeActivity.length; i++) {
        const data = tradeActivity[i];
        
        for (let j = 0; j < data.length; j++) {
            const info = data[j];
            
            let transaction_result = makeTransaction(accounts, info);
            totalReport = [...totalReport, transaction_result];
        }
    }
    
    // show result
    return totalReport;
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