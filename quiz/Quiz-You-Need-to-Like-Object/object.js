function ganjilGenapAsianGames(date, data) {
  if (date < 1 || date > 31) {
    return 'invalid dates';
  }
  
  let violations = 0;
  let dateIsGanjil = date % 2 !== 0;
  
  for (let i = 0; i < data.length; i++) {
    let vehicle = data[i];
    if (vehicle.type !== 'Mobil') {
      continue;
    }
    
    let plat = vehicle.plat;
    let lastDigit = '';
    for (let j = plat.length - 1; j >= 0; j--) {
      let char = plat[j];
      if (char >= '0' && char <= '9') {
        lastDigit = char;
        break;
      }
    }
    
    if (lastDigit === '') {
      continue;
    }
    
    let platIsGanjil = parseInt(lastDigit) % 2 !== 0;
    
    if (dateIsGanjil && !platIsGanjil) {
      violations++;
    } else if (!dateIsGanjil && platIsGanjil) {
      violations++;
    }
  }
  
  return violations;
}

console.log(ganjilGenapAsianGames(30, [{
  plat: 'B 1234 ABC',
  type: 'Mobil'
}, {
  plat: 'A 2457 HE',
  type: 'Motor'
}, {
  plat: 'AB 87 RFS',
  type: 'Motor'
}, {
  plat: 'Z 999 ERT',
  type: 'Mobil'
}]));

console.log(ganjilGenapAsianGames(26, [{
  plat: 'A 24 HE',
  type: 'Mobil'
}, {
  plat: 'AB 871 RFS',
  type: 'Mobil'
}, {
  plat: 'Z 9992 ERT',
  type: 'Mobil'
}]));

console.log(ganjilGenapAsianGames(1, [{
  plat: 'A 24 WE',
  type: 'Mobil'
}, {
  plat: 'AB 871 RFS',
  type: 'Mobil'
}, {
  plat: 'Z 9992 XOXO',
  type: 'Mobil'
}]));

console.log(ganjilGenapAsianGames(1, [{
  plat: 'A 2431 HE',
  type: 'Motor'
}, {
  plat: 'AB 8711 RFS',
  type: 'Motor'
}, {
  plat: 'Z 999 ERT',
  type: 'Motor'
}]));

console.log(ganjilGenapAsianGames(32, [{
  plat: 'X 123 HAHA',
  type: 'Mobil'
}]));

console.log(ganjilGenapAsianGames(0, [{
  plat: 'X 123 HAHA',
  type: 'Mobil'
}]));

function economyChangeSummary(tradeActivity) {
  let duitJeff = 100000;
  let duitLarry = 95000;
  let duitJack = 90000;
  
  let result = [];
  
  for (let i = 0; i < tradeActivity.length; i++) {
    for (let j = 0; j < tradeActivity[i].length; j++) {
      let trade = tradeActivity[i][j];
      
      let name = '';
      let percentStr = '';
      let isPercent = false;
      
      for (let k = 0; k < trade.length; k++) {
        if (trade[k] === '+' || trade[k] === '-') {
          isPercent = true;
          name = trade.substring(0, k);
          percentStr = trade.substring(k);
          break;
        }
      }
      
      let percent = parseFloat(percentStr.substring(1)) / 100;
      let isPlus = percentStr[0] === '+';
      
      let owner = '';
      if (name === 'Jeff Bezos') {
        if (isPlus) {
          duitJeff = duitJeff + (duitJeff * percent);
        } else {
          duitJeff = duitJeff - (duitJeff * percent);
        }
        owner = 'Amazon';
        result.push({ name: name, deposit: duitJeff, owner: owner });
      } else if (name === 'Larry Page') {
        if (isPlus) {
          duitLarry = duitLarry + (duitLarry * percent);
        } else {
          duitLarry = duitLarry - (duitLarry * percent);
        }
        owner = 'Google';
        result.push({ name: name, deposit: duitLarry, owner: owner });
      } else if (name === 'Jack Ma') {
        if (isPlus) {
          duitJack = duitJack + (duitJack * percent);
        } else {
          duitJack = duitJack - (duitJack * percent);
        }
        owner = 'Alibaba';
        result.push({ name: name, deposit: duitJack, owner: owner });
      }
    }
  }
  
  return result;
}

console.log(economyChangeSummary([
  ['Jeff Bezos+5%', 'Larry Page+10%', 'Jeff Bezos-3%'],
  ['Larry Page+2%', 'Larry Page-1%'],
  ['Jack Ma+4%'],
  ['Larry Page-8%', 'Jack Ma+20%', 'Jeff Bezos-3%', 'Jeff Bezos+8%']
]));

console.log('==============================================================================');

console.log(economyChangeSummary([
  ['Jeff Bezos-10%']
]));

function initialObjectGrouping(studentsArr) {
  let result = {};
  
  for (let i = 0; i < studentsArr.length; i++) {
    let name = studentsArr[i];
    let initial = name[0];
    
    if (!result[initial]) {
      result[initial] = [];
    }
    result[initial].push(name);
  }
  
  return result;
}

console.log(initialObjectGrouping(['Budi', 'Badu', 'Joni', 'Jono']));
console.log(initialObjectGrouping(['Mickey', 'Yusuf', 'Donald', 'Ali', 'Gong']));
console.log(initialObjectGrouping(['Rock', 'Stone', 'Brick', 'Rocker', 'Sticker']));

function travelingIndonesia(arr, emoney) {
  if (arr.length === 0) {
    return [];
  }
  
  let discount = 0;
  if (emoney === 'OVO') {
    discount = 0.15;
  } else if (emoney === 'Dana') {
    discount = 0.10;
  } else if (emoney === 'Gopay') {
    discount = 0.05;
  }
  
  let baseCost = {
    'Pesawat': 275000,
    'Kereta': 250000,
    'Bis': 225000
  };
  
  let cities = ['Yogyakarta', 'Semarang', 'Surabaya', 'Denpasar'];
  
  let result = [];
  
  for (let i = 0; i < arr.length; i++) {
    let parts = [];
    let current = '';
    for (let j = 0; j < arr[i].length; j++) {
      if (arr[i][j] === '-') {
        parts.push(current);
        current = '';
      } else {
        current += arr[i][j];
      }
    }
    parts.push(current);
    
    let name = parts[0];
    let departureCity = parts[1];
    let destinationCity = parts[2];
    let transport = parts[3];
    
    let idxDeparture = -1;
    let idxDestination = -1;
    for (let k = 0; k < cities.length; k++) {
      if (cities[k] === departureCity) {
        idxDeparture = k;
      }
      if (cities[k] === destinationCity) {
        idxDestination = k;
      }
    }
    
    let distance = Math.abs(idxDestination - idxDeparture);
    let cost = baseCost[transport] * distance;
    let discountedCost = cost * (1 - discount);
    
    result.push({
      name: name,
      departureCity: departureCity,
      destinationCity: destinationCity,
      transport: transport,
      totalCost: discountedCost
    });
  }
  
  return result;
}

console.log(travelingIndonesia(['Danang-Yogyakarta-Semarang-Bis', 'Alif-Denpasar-Surabaya-Kereta', 'Bahari-Semarang-Denpasar-Pesawat'], 'OVO'));

console.log('==================================================================================================');

console.log(travelingIndonesia(['Shafur-Surabaya-Yogyakarta-Kereta', 'Taufik-Semarang-Surabaya-Pesawat', 'Alex-Yogyakarta-Semarang-Kereta'], 'Dana'));

console.log('==================================================================================================');

console.log(travelingIndonesia(['Andika-Denpasar-Surabaya-Bis', 'Katy-Surabaya-Denpasar-Pesawat'], 'Gopay'));

console.log('==================================================================================================');

console.log(travelingIndonesia(['Putra-Denpasar-Yogyakarta-Pesawat'], 'Cash'));

console.log(travelingIndonesia([], 'Cash'));

function deleteUndefinedKeys(data) {
  if (data.length === 0) {
    return 'No data';
  }
  
  let result = [];
  
  for (let i = 0; i < data.length; i++) {
    let obj = data[i];
    let newObj = {};
    
    for (let key in obj) {
      if (obj[key] !== undefined) {
        newObj[key] = obj[key];
      }
    }
    
    result.push(newObj);
  }
  
  return result;
}

console.log(deleteUndefinedKeys([{
    name: 'Dimitri',
    address: undefined,
    email: 'dimitri@mail.com',
    age: undefined,
    gender: 'male'
  },
  {
    name: 'Alexei',
    address: 'Earth',
    email: undefined,
    age: 18,
    gender: 'male'
  }
]));

console.log(deleteUndefinedKeys([{
    band: 'Ghost',
    formed: 2006,
    members: ['Papa Emeritus', 'Alpha', 'Omega', 'Water', 'Wind', 'Earth'],
    genre: 'Heavy Metal',
    rating: undefined
  },
  {
    band: 'BABYMETAL',
    formed: undefined,
    members: ['SU-METAL', 'MOAMETAL', 'YUIMETAL'],
    genre: 'Kawaii Metal',
    rating: undefined
  },
  {
    band: 'Avatar',
    formed: 2006,
    members: undefined,
    genre: undefined,
    rating: 5
  }
]));

console.log(deleteUndefinedKeys([]));
