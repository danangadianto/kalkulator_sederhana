let ulang = true;

while (ulang) {
  // Input angka pertama
  let angka1 = prompt("Masukkan angka pertama:");

  // Validasi angka pertama
  if (isNaN(Number(angka1))) {
    alert("Error! Masukkan angka yang valid.");
    continue;
  }

  angka1 = Number(angka1);

  // Input operator
  let operator = prompt("Masukkan operator (+, -, *, /):");

  // Validasi operator
  if (
    operator !== "+" &&
    operator !== "-" &&
    operator !== "*" &&
    operator !== "/"
  ) {
    alert("Error! Operator tidak valid.");
    continue;
  }

  // Input angka kedua
  let angka2 = prompt("Masukkan angka kedua:");

  // Validasi angka kedua
  if (isNaN(Number(angka2))) {
    alert("Error! Masukkan angka yang valid.");
    continue;
  }

  angka2 = Number(angka2);

  // Variabel hasil
  let hasil;

  // Proses perhitungan
  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;

    case "-":
      hasil = angka1 - angka2;
      break;

    case "*":
      hasil = angka1 * angka2;
      break;

    case "/":
      if (angka2 === 0) {
        alert("Error! Tidak bisa membagi dengan nol.");
        continue;
      }

      hasil = angka1 / angka2;
      break;
  }

  // Menampilkan hasil
  alert("Hasil = " + hasil);

  // Tanya apakah ingin mengulang
  ulang = confirm("Apakah ingin menghitung lagi?");
}

alert("Terima kasih telah menggunakan kalkulator.");
