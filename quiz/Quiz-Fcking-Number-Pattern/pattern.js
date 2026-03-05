function missingNum(arr) {
  if (!arr || arr.length === 0) {
    return [];
  }
  
  let allNumbers = [];
  let maxNum = -Infinity;
  let minNum = Infinity;
  
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] !== ' ') {
        let num = parseInt(arr[i][j]);
        allNumbers.push(num);
        if (num > maxNum) maxNum = num;
        if (num < minNum) minNum = num;
      }
    }
  }
  
  let missing = [];
  for (let i = minNum; i <= maxNum; i++) {
    let found = false;
    for (let j = 0; j < allNumbers.length; j++) {
      if (allNumbers[j] === i) {
        found = true;
        break;
      }
    }
    if (!found) {
      missing.push(i);
    }
  }
  
  return missing;
}

console.log(missingNum([
  [3, ' ', 5],
  [1, ' ', 7],
  [9, ' ', ' ']
]));
console.log(missingNum([
  [2, ' '],
  [' ', 5]
]));
console.log(missingNum([
  [11, ' ', 13],
  [17, ' ', 19],
  [' ', 16, ' ']
]));
console.log(missingNum([
  [3, ' ', 5, 15],
  [1, ' ', 7, 13],
  [9, ' ', ' ', 12],
  [' ', 16, ' ', ' ']
]));
console.log(missingNum([]));

function squareNumberPattern(num) {
  if (num < 3) {
    return 'Minimal input adalah 3';
  }
  
  let result = [];
  let counter = 1;
  
  for (let i = 0; i < num; i++) {
    let row = [];
    for (let j = 0; j < num; j++) {
      let val = counter;
      
      let symbol;
      if (val % 4 === 0) {
        symbol = '#';
      } else if (val % 2 === 0) {
        symbol = 'o';
      } else {
        symbol = 'x';
      }
      
      row.push(symbol);
      counter++;
    }
    if (i % 2 !== 0) {
      row.reverse();
    }
    result.push(row);
  }
  
  return result;
}

console.log(squareNumberPattern(3));
console.log(squareNumberPattern(4));
console.log(squareNumberPattern(5));
console.log(squareNumberPattern(2));

function squareNumber(num) {
  if (num < 3) {
    return 'Minimal input adalah 3';
  }
  
  let result = [];
  let counter = num * num;
  
  for (let i = 0; i < num; i++) {
    let row = [];
    for (let j = 0; j < num; j++) {
      row.push(counter);
      counter--;
    }
    result.push(row);
  }
  
  for (let i = 1; i < result.length; i += 2) {
    result[i].reverse();
  }
  
  return result;
}

console.log(squareNumber(3));
console.log(squareNumber(4));
console.log(squareNumber(5));
console.log(squareNumber(2));
