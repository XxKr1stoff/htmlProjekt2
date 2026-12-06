const liczniki = document.querySelectorAll(".licznik");

liczniki.forEach((licznik) => {
  const wyswietlacz = licznik.querySelector(".ilosc");
  const dodaj = licznik.querySelector(".dodaj");
  const odejmij = licznik.querySelector(".odejmij");

  let ilosc = 0;

  dodaj.addEventListener("click", () => {
    if (ilosc < 999) {
      ilosc++;
      wyswietlacz.textContent = ilosc;
    }
  });

  odejmij.addEventListener("click", () => {
    if (ilosc > 0) {
      ilosc--;
      wyswietlacz.textContent = ilosc;
    }
  });
});
