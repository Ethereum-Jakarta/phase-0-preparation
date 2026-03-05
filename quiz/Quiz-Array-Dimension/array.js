function doubleReverse(arr) {
  if (arr.length === 0) {
    return 'invalid input parameter';
  }
  
  let result = [];
  
  for (let i = arr.length - 1; i >= 0; i--) {
    let word = arr[i];
    if (word.length % 2 === 0) {
      let reversed = '';
      for (let j = word.length - 1; j >= 0; j--) {
        reversed += word[j];
      }
      result.push(reversed);
    } else {
      result.push(word);
    }
  }
  
  return result;
}

console.log(doubleReverse(['rabu', 'cinta', 'benci', 'masuk', 'nikmat']));
console.log(doubleReverse(['aku', 'sayang', 'kamu']));
console.log(doubleReverse(['pelakor', 'perusak', 'rumah', 'tangga']));
console.log(doubleReverse([]));

function findNotRelative(arr1, arr2) {
  let result = [];
  
  for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        found = true;
        break;
      }
    }
    if (!found) {
      result.push(arr1[i]);
    }
  }
  
  return result;
}

console.log(findNotRelative([3, 6, 10, 12, 15], [1, 3, 5, 10, 16]));
console.log(findNotRelative([10, 20, 36, 59], [5, 10, 15, 59]));
console.log(findNotRelative([1, 2, 3], [2, 1, 3]));

function minDistanceBetweenGreatest(arr) {
  if (arr.length === 0) {
    return 0;
  }
  
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  
  let indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === max) {
      indices.push(i);
    }
  }
  
  if (indices.length === 1) {
    return 0;
  }
  
  let minDist = arr.length;
  for (let i = 0; i < indices.length - 1; i++) {
    let dist = indices[i + 1] - indices[i];
    if (dist < minDist) {
      minDist = dist;
    }
  }
  
  return minDist;
}

console.log(minDistanceBetweenGreatest([3, 5, 2, 3, 5, 3, 5]));
console.log(minDistanceBetweenGreatest([1, 1, 1, 1, 1, 1]));
console.log(minDistanceBetweenGreatest([7, 8, 5, 2, 1, 1]));

function averageLengthWord(words) {
  let wordsArr = [];
  let currentWord = '';
  
  for (let i = 0; i < words.length; i++) {
    let char = words[i];
    if (char !== ' ') {
      currentWord += char;
    } else if (currentWord !== '') {
      wordsArr.push(currentWord);
      currentWord = '';
    }
  }
  if (currentWord !== '') {
    wordsArr.push(currentWord);
  }
  
  if (wordsArr.length === 0) {
    return [];
  }
  
  let totalLength = 0;
  for (let i = 0; i < wordsArr.length; i++) {
    totalLength += wordsArr[i].length;
  }
  
  let avg = Math.round(totalLength / wordsArr.length);
  
  let result = [];
  for (let i = 0; i < wordsArr.length; i++) {
    if (wordsArr[i].length === avg) {
      result.push(wordsArr[i]);
    }
  }
  
  return result;
}

console.log(averageLengthWord('Do you want to become a great coder ?'));
console.log(averageLengthWord('You dont know what you have until you lose it!'));
console.log(averageLengthWord('I am diligent'));
