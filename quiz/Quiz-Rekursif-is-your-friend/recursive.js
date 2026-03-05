function angkaTerbesar(arr) {
  if (arr.length === 0) {
    return -1;
  }
  
  if (arr.length === 1) {
    return arr[0];
  }
  
  let restMax = angkaTerbesar(arr.slice(1));
  return arr[0] > restMax ? arr[0] : restMax;
}

console.log(angkaTerbesar([2, 3, 7, 6, 5]));
console.log(angkaTerbesar([9, 3, 7, 4, 1]));
console.log(angkaTerbesar([2, 1, 7, 2, 8]));
console.log(angkaTerbesar([]));

function changeXRecursive(data, jenis) {
  if (data.length === 0) {
    return '';
  }
  
  let first = data[0];
  let isGanjil = jenis === 'ganjil';
  
  let transformed = '';
  if (isGanjil) {
    transformed = (parseInt(first) % 2 === 0) ? 'x' : first;
  } else {
    transformed = (parseInt(first) % 2 !== 0) ? 'x' : first;
  }
  
  return transformed + changeXRecursive(data.slice(1), jenis);
}

console.log(changeXRecursive("012345678922468", "ganjil"));
console.log(changeXRecursive("0123456789", "genap"));

function consonantCounterRecursive(sentences) {
  if (sentences.length === 0) {
    return 0;
  }
  
  let first = sentences[0].toLowerCase();
  let isConsonant = true;
  
  if (first >= 'a' && first <= 'z') {
    if (first === 'a' || first === 'e' || first === 'i' || first === 'o' || first === 'u') {
      isConsonant = false;
    }
  } else {
    isConsonant = false;
  }
  
  return (isConsonant ? 1 : 0) + consonantCounterRecursive(sentences.slice(1));
}

console.log(consonantCounterRecursive('alDi Suka MakAn baksO'));
console.log(consonantCounterRecursive('AziZy'));
console.log(consonantCounterRecursive('awt6an'));

function dividableRecursive(array, num) {
  if (array.length === 0) {
    return '';
  }
  
  let first = array[0];
  let rest = dividableRecursive(array.slice(1), num);
  
  if (first % num === 0) {
    if (rest === '') {
      return first;
    }
    return first + ' ' + rest;
  }
  return rest;
}

console.log(dividableRecursive([66, 33, 55, 44, 11], 3));
console.log(dividableRecursive([123, 222, 100, 50, 32], 2));
console.log(dividableRecursive([125, 500, 201, 202, 66], 5));
console.log(dividableRecursive([66, 33, 55, 44, 132], 6));

function hapusSimbolRec(str) {
  if (str.length === 0) {
    return '';
  }
  
  let first = str[0];
  let isAlphanumeric = (
    (first >= 'a' && first <= 'z') ||
    (first >= 'A' && first <= 'Z') ||
    (first >= '0' && first <= '9')
  );
  
  return (isAlphanumeric ? first : '') + hapusSimbolRec(str.slice(1));
}

console.log(hapusSimbolRec('test4@aa'));
console.log(hapusSimbolRec('devel0p3r s3j@@ati'));
console.log(hapusSimbolRec('ma@#k!an~'));
console.log(hapusSimbolRec('coding'));
console.log(hapusSimbolRec('1+3-5*2=100'));

function palindromeRecursive(sentence) {
  function isPalindrome(str) {
    if (str.length <= 1) {
      return true;
    }
    if (str[0] !== str[str.length - 1]) {
      return false;
    }
    return isPalindrome(str.slice(1, -1));
  }
  
  let clean = '';
  for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i];
    if (char >= 'a' && char <= 'z') {
      clean += char;
    } else if (char >= 'A' && char <= 'Z') {
      clean += char.toLowerCase();
    }
  }
  
  return isPalindrome(clean);
}

console.log(palindromeRecursive('katak'));
console.log(palindromeRecursive('blanket'));
console.log(palindromeRecursive('civic'));
console.log(palindromeRecursive('kasur rusak'));
console.log(palindromeRecursive('mister'));

function parseNumber(equation) {
  if (equation < 10) {
    return equation.toString();
  }
  
  let lastDigit = equation % 10;
  let rest = Math.floor(equation / 10);
  let restStr = parseNumber(rest);
  
  return restStr + '+' + lastDigit;
}

console.log(parseNumber(3333));
console.log(parseNumber(90));
console.log(parseNumber(2333));

function piramid(n) {
  if (n <= 0) {
    return 0;
  }
  return n + piramid(n - 1);
}

console.log(piramid(0));
console.log(piramid(1));
console.log(piramid(2));
console.log(piramid(3));
console.log(piramid(4));
console.log(piramid(5));
console.log(piramid(6));
console.log(piramid(100));
console.log(piramid(888));

function virusCheckRecursive(str, viruses) {
  if (str.length === 0) {
    return viruses ? 0 : 'There is no virus';
  }
  
  if (!viruses) {
    return 'There is no virus';
  }
  
  let virusArr = [];
  let current = '';
  for (let i = 0; i < viruses.length; i++) {
    if (viruses[i] === '|') {
      virusArr.push(current);
      current = '';
    } else {
      current += viruses[i];
    }
  }
  if (current !== '') {
    virusArr.push(current);
  }
  
  let first = str[0].toLowerCase();
  let count = 0;
  for (let i = 0; i < virusArr.length; i++) {
    if (first === virusArr[i].toLowerCase()) {
      count = 1;
      break;
    }
  }
  
  return count + virusCheckRecursive(str.slice(1), viruses);
}

console.log(virusCheckRecursive('qlD4MZax0raQqew', 'x|0|q'));
console.log(virusCheckRecursive('HH0NBP1zRa', 'h|r'));
console.log(virusCheckRecursive('4O4TmIF6ONaiMlzpXxPqwy', '4|X|p'));
console.log(virusCheckRecursive('mjBgPlzks', 'm'));
console.log(virusCheckRecursive('AIn4Ks05bBaa', 'x'));
console.log(virusCheckRecursive('RsMFjBUjvIaP'));
console.log(virusCheckRecursive(''));

function numberIterator(num) {
  if (num === 0) {
    return '0';
  }
  return numberIterator(num - 1) + num;
}

console.log(numberIterator(5));
console.log(numberIterator(7));
console.log(numberIterator(3));
console.log(numberIterator(1));
console.log(numberIterator(0));
