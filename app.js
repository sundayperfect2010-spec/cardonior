
function calculateTrade() {
  const country = document.getElementById("country");
  const card = document.getElementById("card");
  const amount = document.getElementById("amount");
  const result = document.getElementById("result");

  const countryValue = country.value;
  const cardValue = card.value;
  const amountValue = Number(amount.value);

  if (!countryValue || !cardValue || !amountValue || amountValue <= 0) {
    result.textContent = "Please select a country and card, and enter a valid amount.";
    return;
  }

  // Illustrative demo rate only — not a live market rate.
  const demoRate = 1500;
  const estimatedValue = amountValue * demoRate;

  result.textContent =
    "Demo estimate: ₦" +
    estimatedValue.toLocaleString("en-NG") +
    ". This is not a live trading quote.";
}
