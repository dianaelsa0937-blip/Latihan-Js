function cekStatus(nilai) {
  if (nilai >= 75) {
    console.log("Lulus");
  } else {
    console.log("Remedial");
  }
}

function cekRole(kode) {
  switch (kode) {
    case "A":
      console.log("Admin");
      break;
    case "U":
      console.log("User");
      break;
    default:
      console.log("Guest");
  }
}

// Soal 1
cekStatus(80); // Lulus
cekStatus(60); // Remedial

// Soal 2
cekRole("A"); // Admin
cekRole("U"); // User
cekRole("X"); // Guest
