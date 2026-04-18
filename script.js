
alert("Sizda hozir random sonlar chiqishi boshladi 🙂");
let son = Math.floor(Math.random() * 100) + 1;
alert("Random orqali chiqqan son: " + son);
confirm("Biz random sonni 2 ga ko‘paytirmoqchi va bo‘lmoqchimiz!");
let kopaytma = son * 2;
let bolish = kopaytma / 4;
let qoldiq = bolish % 3;
alert(
  "Random orqali chiqqan son: " + son + " edi\n" +
  "biz uni 2 ga ko‘paytirib " + kopaytma + " sonini chiqardik,\n" +
  "va shu sonni 4 ga bo‘lib: " + bolish + " sonini chiqardik,\n" +
  "va shu sonni 3 ga bo‘lgandagi qoldiq: " + qoldiq + " sonini chiqardik"
);