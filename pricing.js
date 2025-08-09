window.addEventListener("DOMContentLoaded", function () {
  // Base prices in PKR
  const basePrices = {
    basic: 29851,
    standard: 116419,
    premium: 214927,
  };

  // Extra delivery charges in PKR
  const extraCharges = {
    "days-basic": {
      "5-days": 0,
      "2-days": 40000,
    },
    "days-standard": {
      "7-days": 0,
      "4-days": 55000,
    },
    "days-premium": {
      "14-days": 0,
      "6-days": 70000,
    },
  };

  let exchangeRate = 1;
  let currency = "PKR";
  let currencySymbol = "PKR ";

  function formatPrice(amount) {
    return currencySymbol + amount.toLocaleString();
  }

  function updatePrices() {
    const selectedBasic =
      document.querySelector('input[name="days-basic"]:checked')?.value ||
      "5-days";
    const selectedStandard =
      document.querySelector('input[name="days-standard"]:checked')?.value ||
      "7-days"; // Fixed: was days-basic
    const selectedPremium =
      document.querySelector('input[name="days-premium"]:checked')?.value ||
      "14-days";

    const totalBasic =
      basePrices.basic + extraCharges["days-basic"][selectedBasic];
    const totalStandard =
      basePrices.standard + extraCharges["days-standard"][selectedStandard];
    const totalPremium =
      basePrices.premium + extraCharges["days-premium"][selectedPremium];

    const basicConverted = Math.round(totalBasic * exchangeRate);
    const standardConverted = Math.round(totalStandard * exchangeRate);
    const premiumConverted = Math.round(totalPremium * exchangeRate);

    const discountedBasic = Math.round(basicConverted * 0.9);
    const discountedStandard = Math.round(standardConverted * 0.8);
    const discountedPremium = Math.round(premiumConverted * 0.85);

    document.getElementById("price-basic-original").textContent =
      formatPrice(basicConverted);
    document.getElementById("price-basic").textContent =
      formatPrice(discountedBasic);

    document.getElementById("price-standard-original").textContent =
      formatPrice(standardConverted);
    document.getElementById("price-standard").textContent =
      formatPrice(discountedStandard);

    document.getElementById("price-premium-original").textContent =
      formatPrice(premiumConverted);
    document.getElementById("price-premium").textContent =
      formatPrice(discountedPremium);
  }

  // Detect user location and get currency
  fetch("https://ipapi.co/json/")
    .then((res) => res.json())
    .then((location) => {
      currency = location.currency || "PKR";
      document.getElementById(
        "user-location"
      ).textContent = `Showing prices in ${currency}`;

      return fetch(
        `https://v6.exchangerate-api.com/v6/daaeff1dd2eddd744767c814/latest/PKR`
      );
    })
    .then((res) => res.json())
    .then((data) => {
      if (data && data.conversion_rates && data.conversion_rates[currency]) {
        exchangeRate = data.conversion_rates[currency];
        currencySymbol = getCurrencySymbol(currency);
      }

      updatePrices();
    })
    .catch((error) => {
      console.error("Currency conversion failed. Using PKR.", error);
      document.getElementById("user-location").textContent =
        "Showing prices in PKR";
      updatePrices();
    });

  // Helper function to get currency symbols
  function getCurrencySymbol(currencyCode) {
    const symbols = {
      USD: "$",
      EUR: "€",
      GBP: "£",
      JPY: "¥",
      PKR: "PKR ",
      INR: "₹",
      AUD: "A$",
      CAD: "C$",
      CHF: "CHF ",
      CNY: "¥",
      SEK: "kr",
      NZD: "NZ$",
      MXN: "$",
      SGD: "S$",
      HKD: "HK$",
      NOK: "kr",
      TRY: "₺",
      RUB: "₽",
      BRL: "R$",
      KRW: "₩",
      PLN: "zł",
      THB: "฿",
      CZK: "Kč",
      DKK: "kr",
      HUF: "Ft",
      ILS: "₪",
      CLP: "$",
      PHP: "₱",
      AED: "AED ",
      COP: "$",
      SAR: "SR ",
      MYR: "RM",
      RON: "lei",
      BGN: "лв",
      HRK: "kn",
      ISK: "kr",
    };
    return symbols[currencyCode] || currencyCode + " ";
  }

  // Listen for delivery option changes
  document
    .querySelectorAll(
      'input[name="days-basic"], input[name="days-standard"], input[name="days-premium"]'
    )
    .forEach((input) => {
      input.addEventListener("change", updatePrices);
    });

  // Initial call
  updatePrices();
});
