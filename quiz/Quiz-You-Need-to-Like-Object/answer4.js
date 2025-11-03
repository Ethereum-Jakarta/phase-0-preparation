/*
Function travelingIndonesia akan mengembalikan nilai sebuah string suatu perjalanan seseorang
di kota-kota besar yang ada di Indonesia.

Secara berturut-turut rute akan berlangsung ;
Yogyakarta > Semarang > Surabaya > Denpasar

Rute tersebut berlaku arah sebaliknya.
Traveller dapat menggunakan transportasi yang disediakan oleh
Pemerintah yaitu berupa :

- Pesawat, biayanya 275000
- Kereta, biayanya 250000
- Bis, biayanya 225000

Biaya tersebut berlaku untuk jarak 1 kota saja.

Dikarenakan traveller berkeliling Indonesia bertepatan dengan digalakkannya visit Indonesia
Maka traveller akan mendapatkan diskon menggunakan metode pembayaran tertentu;

- OVO > akan mendapatkan diskon 15% setiap kota
- Dana > akan mendapatkan diskon 10% setiap kota
- Gopay > akan mendapatkan diskon 5% setiap kota
- Cash > normal;

Function tersebut akan mengembalikan siapa yang mengeluarkan biaya paling besar (sudah termasuk diskon);

Note:
1. Hanya boleh menggunakan built in function .push();
*/

function travelingIndonesia(arr, emoney) {
  //code here
  const route = ["Yogyakarta", "Semarang", "Surabaya", "Denpasar"];
  const biaya = { Pesawat: 275000, Kereta: 250000, Bis: 225000 };
  const diskon =
    (emoney === "OVO" && 0.85) ||
    (emoney === "Dana" && 0.9) ||
    (emoney === "Gopay" && 0.95) ||
    (emoney === "Cash" && 1);

  // bikin objek pakai manual loop
  const result = [];

  for (let trip of arr) {
    const travel = {
      name: "",
      departureCity: "",
      destinationCity: "",
      transport: "",
      totalCost: 0,
    };

    // mapping
    let phase = 0;
    for (let char of trip) {
      switch (phase) {
        case 0:
          if (char !== "-") travel.name += char;
          if (char === "-") phase += 1;
          break;
        case 1:
          if (char !== "-") travel.departureCity += char;
          if (char === "-") phase += 1;
          break;
        case 2:
          if (char !== "-") travel.destinationCity += char;
          if (char === "-") phase += 1;
          break;
        case 3:
          if (char !== "-") travel.transport += char;
          if (char === "-") phase += 1;
          break;
        default:
          break;
      }
    }
    //nyari jarak rute
    let departureIndex;
    let destinationIndex;
    for (let i = 0; i < route.length; i++) {
      if (!departureIndex && route[i] === travel.departureCity)
        departureIndex = i;
      if (!destinationIndex && route[i] === travel.destinationCity)
        destinationIndex = i;
    }
    const jarak = Math.abs(departureIndex - destinationIndex);

    // totalan
    travel.totalCost = jarak * biaya[travel.transport] * diskon;
    result.push(travel);
  }

  // sort pakai bubble aja biar gampang wkwk
  const finalResult = [...result];
  const n = finalResult.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (finalResult[j].totalCost < finalResult[j + 1].totalCost) {
        const temp = finalResult[j];
        finalResult[j] = finalResult[j + 1];
        finalResult[j + 1] = temp;
      }
    }
  }
  return finalResult;
}

console.log(
  travelingIndonesia(
    [
      "Danang-Yogyakarta-Semarang-Bis",
      "Alif-Denpasar-Surabaya-Kereta",
      "Bahari-Semarang-Denpasar-Pesawat",
    ],
    "OVO"
  )
);
/*
[ { name: 'Bahari',
    departureCity: 'Semarang',
    destinationCity: 'Denpasar',
    transport: 'Pesawat',
    totalCost: 467500 },
  { name: 'Alif',
    departureCity: 'Denpasar',
    destinationCity: 'Surabaya',
    transport: 'Kereta',
    totalCost: 212500 },
  { name: 'Danang',
    departureCity: 'Yogyakarta',
    destinationCity: 'Semarang',
    transport: 'Bis',
    totalCost: 191250 } ]
*/
console.log(
  "=================================================================================================="
);
console.log(
  travelingIndonesia(
    [
      "Shafur-Surabaya-Yogyakarta-Kereta",
      "Taufik-Semarang-Surabaya-Pesawat",
      "Alex-Yogyakarta-Semarang-Kereta",
    ],
    "Dana"
  )
);
// /*
// [ { name: 'Shafur',
//     departureCity: 'Surabaya',
//     destinationCity: 'Yogyakarta',
//     transport: 'Kereta',
//     totalCost: 450000 },
//   { name: 'Taufik',
//     departureCity: 'Semarang',
//     destinationCity: 'Surabaya',
//     transport: 'Pesawat',
//     totalCost: 247500 },
//   { name: 'Alex',
//     departureCity: 'Yogyakarta',
//     destinationCity: 'Semarang',
//     transport: 'Kereta',
//     totalCost: 225000 } ]
// */
console.log(
  "=================================================================================================="
);
console.log(
  travelingIndonesia(
    ["Andika-Denpasar-Surabaya-Bis", "Katy-Surabaya-Denpasar-Pesawat"],
    "Gopay"
  )
);
// /*
// [ { name: 'Katy',
//     departureCity: 'Surabaya',
//     destinationCity: 'Denpasar',
//     transport: 'Pesawat',
//     totalCost: 261250 },
//   { name: 'Andika',
//     departureCity: 'Denpasar',
//     destinationCity: 'Surabaya',
//     transport: 'Bis',
//     totalCost: 213750 } ]
// */
console.log(
  "=================================================================================================="
);
console.log(travelingIndonesia(["Putra-Denpasar-Yogyakarta-Pesawat"], "Cash"));
// /*
// [ { name: 'Putra',
//     departureCity: 'Denpasar',
//     destinationCity: 'Yogyakarta',
//     transport: 'Pesawat',
//     totalCost: 825000 } ]
// */
console.log(travelingIndonesia([], "Cash")); // [];
