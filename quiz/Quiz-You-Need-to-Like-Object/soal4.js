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

function getTravelDistance(departureCity, destinationCity) {
    const destination_map = ["Yogyakarta", "Semarang", "Surabaya", "Denpasar"];
    
    let departurePoint = null;
    let destinationPoint = null;

    // tentukan koordinat titik berangkat dan titik destinasi
    for (let i = 0; i < destination_map.length; i++) {
        const city = destination_map[i];
        
        if (city === departureCity) {departurePoint = i; continue}
        if (city === destinationCity) {destinationPoint = i; continue}
    }

    let jarak_transportasi = (departurePoint - destinationPoint);

    // kalau jaraknya negatif yaudah ubah jadi positif
    // negatif * negatif = positif 😎😎😎
    if (jarak_transportasi < 0) jarak_transportasi = (jarak_transportasi * -2) / 2;

    return jarak_transportasi;
}

function travelingIndonesia(arr, emoney) {
    //code here
    const invoices = [];

    if (arr.length < 1) return invoices;

    // proses membuat invoices berisi kumpulan invoice
    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        const data = mySplit(value, '-');

        const name = data[0];
        const departureCity = data[1];
        const destinationCity = data[2];
        const transport = data[3];

        let transportCost = 0;
        let travelDistance = null;
        let diskon = 0;
        let totalCost = 0;

        // cari tau harga transportasi
        switch(transport) {
            case "Pesawat": transportCost = 275000; break;
            case "Kereta": transportCost = 250000; break;
            case "Bis": transportCost = 225000; break;
        }

        // hitung diskon harga transportasi
        switch (emoney) {
            case "OVO": diskon = (15 / 100) * transportCost; break;
            case "Dana": diskon = (10 / 100) * transportCost; break;
            case "Gopay": diskon = (5 / 100) * transportCost; break;
            case "Cash": diskon = 0 * transportCost; break;
        }
        transportCost -= diskon;

        // tentukan jarak transportasi
        travelDistance = getTravelDistance(departureCity, destinationCity);

        // hitung totalCost
        totalCost = transportCost * travelDistance;

        const invoice = {
            name,
            departureCity,
            destinationCity,
            transport,
            totalCost
        };

        invoices.push(invoice);
    }

    // proses sorting invoices dari yang termahal sampai termurah
    for (let i = 0; i < invoices.length; i++) {
        let invoice_state = null;
        let invoice_position = null;

        for (let j = 0; j < invoices.length; j++) {
            const next_invoice = invoices[j + 1];
            if (!next_invoice) break;

            if (!invoice_state) {
                const invoice = invoices[j];
                invoice_state = invoice;
                invoice_position = j;
            }
            
            const total_cost = invoice_state.totalCost;
            const next_total_cost = next_invoice.totalCost;
            
            if ((total_cost - next_total_cost) < 0) {invoices[invoice_position] = next_invoice; invoices[j + 1] = invoice_state; invoice_position = j + 1; continue}
        }

        invoice_state = null;
        invoice_position = null;
    }

    return invoices;
};

console.log(travelingIndonesia(['Danang-Yogyakarta-Semarang-Bis', 'Alif-Denpasar-Surabaya-Kereta', 'Bahari-Semarang-Denpasar-Pesawat'], 'OVO'));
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
console.log("==================================================================================================");
console.log(travelingIndonesia(['Shafur-Surabaya-Yogyakarta-Kereta', 'Taufik-Semarang-Surabaya-Pesawat', 'Alex-Yogyakarta-Semarang-Kereta'], 'Dana'));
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
console.log("==================================================================================================");
console.log(travelingIndonesia(['Andika-Denpasar-Surabaya-Bis', 'Katy-Surabaya-Denpasar-Pesawat'], 'Gopay'));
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
console.log("==================================================================================================");
console.log(travelingIndonesia(['Putra-Denpasar-Yogyakarta-Pesawat'], 'Cash'));
// /*
// [ { name: 'Putra',
//     departureCity: 'Denpasar',
//     destinationCity: 'Yogyakarta',
//     transport: 'Pesawat',
//     totalCost: 825000 } ]
// */
console.log(travelingIndonesia([], 'Cash')); // [];