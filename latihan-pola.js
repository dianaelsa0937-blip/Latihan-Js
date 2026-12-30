// Soal 1: Segitiga
function segitiga(n) {
  for (let i = 1; i <= n; i++) console.log("*".repeat(i));
}

// Soal 2: Persegi panjang
function persegiPanjang(baris, kolom) {
  for (let i = 0; i < baris; i++) console.log("*".repeat(kolom));
}

// Soal 3: Persegi panjang kosong
function persegiPanjangKosong(baris, kolom) {
  for (let i = 0; i < baris; i++) {
    if (i === 0 || i === baris - 1) console.log("*".repeat(kolom));
    else console.log("*" + " ".repeat(kolom - 2) + "*");
  }
}

// Soal 4: Segitiga sama sisi (1, 22, 333, 4444)
function segitigaAngka(n) {
  for (let i = 1; i <= n; i++) console.log(String(i).repeat(i));
}

// Soal 5: Segitiga sama sisi 2 (1, 23, 456, 78910)
function segitigaBerurutan(n) {
  let angka = 1;
  for (let i = 1; i <= n; i++) {
    let baris = "";
    for (let j = 0; j < i; j++) baris += angka++;
    console.log(baris);
  }
}

// Soal 6: Belah ketupat
function belahKetupat(n) {
  for (let i = 1; i <= n; i++)
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  for (let i = n - 1; i >= 1; i--)
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
}

// Soal 7: Segitiga jam pasir
function jamPasir(n) {
  for (let i = n; i >= 1; i--)
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
  for (let i = 2; i <= n; i++)
    console.log(" ".repeat(n - i) + "*".repeat(2 * i - 1));
}

// Soal 8: Segitiga kosong
function segitigaKosong(n) {
  for (let i = 0; i < n; i++) {
    const spasi = " ".repeat(n - 1 - i);
    if (i === 0) console.log(spasi + "*");
    else if (i === n - 1) console.log("*".repeat(2 * n - 1));
    else console.log(spasi + "*" + " ".repeat(2 * i - 1) + "*");
  }
}

segitiga(4);
persegiPanjang(4, 8);
persegiPanjangKosong(5, 8);
segitigaAngka(4);
segitigaBerurutan(4);
belahKetupat(3);
jamPasir(4);
segitigaKosong(5);
