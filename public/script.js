const share = document.getElementById("share");
if (share) share.value = location.origin + share.dataset.path;

// i used a currency conversion api (https://frankfurter.dev)
const picker = document.getElementById("currency");
if (picker) {
  picker.addEventListener("change", async () => {
    const currency = picker.value;
    let rate = 1;
    if (currency !== "USD") {
      const response = await fetch(`https://api.frankfurter.dev/v2/rate/USD/${currency}`);
      if (!response.ok) return alert("couldn't get the exchange rate. try again.");
      rate = (await response.json()).rate;
    }
    const format = new Intl.NumberFormat("en-US", { style: "currency", currency });
    document.querySelectorAll(".price").forEach((price) => {
      price.textContent = format.format(price.dataset.usd * rate);
    });
  });
}
