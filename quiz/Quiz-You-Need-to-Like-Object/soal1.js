/*
  ================
  ASIAN GAMES GANJIL GENAP
  ================

  description: Sebuah fungsi yang akan mengembalikan berapa banyak jumlah pelanggaran lalu lintas
  yang terjadi saat asian games berlangsung. Pelanggaran akan terhitung apabila
  ada plat mobil yang melintas pada tanggal tertentu dengan nomor plat yang tidak
  sama dengan aturan ganjil genap
  
  rules:
  1. tidak boleh menggunakan built in function .filter(), .map(), .reduce()
  2. Function menerima parameter berupa tanggal dan data kendaraan yang melintas
  3. Function hanya akan bisa membaca dari tanggal 1 sampai 31 ( asumsi setiap bulan memiliki range 
    tanggal tersebut )
  4. Contoh membaca nomor plat kendaraan adalah misal B 1234 HAHA, berarti yang dilihat cukup
  angka paling belakang dari 1234 berarti 4, berati nomor plat mobil ini termasuk genap


  examples:
  JIKA INPUT DATA KENDARAAN = [{
    plat: 'B 1234 ABC',
    type: 'Mobil'
  }, {
    plat: 'A 2457 HE',
    type: 'Motor'
  }, {
    plat: 'Z 999 ERT',
    type: 'Mobil'
  }]
  DAN INPUT TANGGAL ADALAH = 18
  MAKA OUTPUTNYA ADALAH 1, yaitu hanya plat mobil Z 999 ERT karena merupakan jenis kendaraan
  mobil dan memiliki plat 'ganjil'    
*/

function mySplit(data, separator) {
    let newData = [];

    let word = "";
    for (let i = 0; i < data.length; i++) {
        if (data[i] === separator) {
            newData = [...newData, word];
            word = "";
            continue;
        } else {
            word += data[i];
        }
    }

    newData = [...newData, word];
    word = "";
    
    return newData;
}

function ganjilGenapAsianGames(date, data) {
//code here
    let pelanggaran = 0;

    // error condition
    // date tidak di rentang 0 - 31 ✅
    if (date < 1 || date > 31) return "invalid dates";

    // cek apakah tanggal ganjil atau genap
    let jenis_tanggal = date % 2 === 0 ? 'genap' : 'ganjil';

    // proses menghitung pelanggaran
    for (let i = 0; i < data.length; i++) {
      const info = data[i];

      // skip info dengan type selain mobil
      if (info.type !== 'Mobil') continue;

      // cek nomor plat apakah ganjil atau genap
      const angka_plat = mySplit(info.plat, ' ')[1];
      const angka_terakhir = angka_plat[angka_plat.length - 1];
      const jenis_angka = angka_terakhir % 2 === 0 ? 'genap' : 'ganjil';

      // hitung pelanggaran
      // cth: 
      // jenis_tanggal = 'genap'; 
      // jenis_angka = 'ganjil'; 
      // tambah pelanggaran
      if (jenis_tanggal !== jenis_angka) pelanggaran++;
    }
  
    return pelanggaran;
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
}])) // 1

console.log(ganjilGenapAsianGames(26, [{
  plat: 'A 24 HE',
  type: 'Mobil'
}, {
  plat: 'AB 871 RFS',
  type: 'Mobil'
}, {
  plat: 'Z 9992 ERT',
  type: 'Mobil'
}])) // 1

console.log(ganjilGenapAsianGames(1, [{
  plat: 'A 24 WE',
  type: 'Mobil'
}, {
  plat: 'AB 871 RFS',
  type: 'Mobil'
}, {
  plat: 'Z 9992 XOXO',
  type: 'Mobil'
}])) // 2

console.log(ganjilGenapAsianGames(1, [{
  plat: 'A 2431 HE',
  type: 'Motor'
}, {
  plat: 'AB 8711 RFS',
  type: 'Motor'
}, {
  plat: 'Z 999 ERT',
  type: 'Motor'
}])) // 0

console.log(ganjilGenapAsianGames(32, [{
  plat: 'X 123 HAHA',
  type: 'Mobil'
}])) // invalid dates

console.log(ganjilGenapAsianGames(0, [{
  plat: 'X 123 HAHA',
  type: 'Mobil'
}])) // invalid dates