// api.js
const BASE_URL = 
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// ---- Flag update function ----
function updateFlag(element) {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const newSrc = countryCode
    ? `https://flagsapi.com/${countryCode}/flat/64.png`
    : `https://via.placeholder.com/64?text=${currCode}`;
  const img = element.parentElement.querySelector("img");
  if (img) img.src = newSrc;
}

// ---- Populate dropdowns ----
for (let select of dropdowns) {
  select.innerHTML = "";
  for (let currCode in countryList) {
    let opt = document.createElement("option");
    opt.innerText = currCode;
    opt.value = currCode;

    if (select.name === "from" && currCode === "USD") opt.selected = true;
    if (select.name === "to" && currCode === "INR") opt.selected = true;

    select.append(opt);
  }

  // Update flag + exchange rate when selection changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate();
  });
}

// ---- Initialize flags ----
updateFlag(fromCurr);
updateFlag(toCurr);

// ---- Update exchange rate ----
async function updateExchangeRate() {
  let amtVal = parseFloat(amountInput.value);
  if (isNaN(amtVal) || amtVal < 1) {
    amtVal = 1;
    amountInput.value = "1";
  }

  const fromCode = fromCurr.value.toLowerCase();
  const toCode = toCurr.value.toLowerCase();
  const URL = `${BASE_URL}/${fromCode}.json`;

  try {
    const response = await fetch(URL);
    if (!response.ok) {
      msg.innerText = `Unable to fetch rates from ${fromCurr.value}`;
      console.warn("Fetch error status:", response.status, URL);
      return;
    }

    const data = await response.json();

    // ✅ FIXED: rates are nested under the fromCode key
    const rate = data[fromCode][toCode];

    if (typeof rate === "undefined") {
      msg.innerText = `Rate ${fromCurr.value} → ${toCurr.value} not available`;
      console.error("Missing rate in data:", data);
      return;
    }

    const finalAmount = (amtVal * Number(rate)).toFixed(2);
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (err) {
    msg.innerText = "Network error fetching rate.";
    console.error("Fetch error:", err);
  }
}

// ---- Auto-update when amount input changes ----
amountInput.addEventListener("input", updateExchangeRate);

// ---- Button click ----
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// ---- Initial conversion on page load ----
window.addEventListener("load", updateExchangeRate);




















// const BASE_URL =
//   "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

// const dropdowns = document.querySelectorAll(".dropdown select");
// const btn = document.querySelector("form button");
// const fromCurr = document.querySelector(".from select");
// const toCurr = document.querySelector(".to select");
// const msg = document.querySelector(".msg");

// for (let select of dropdowns) {
//   for (currCode in countryList) {
//     let newOption = document.createElement("option");
//     newOption.innerText = currCode;
//     newOption.value = currCode;
//     if (select.name === "from" && currCode === "USD") {
//       newOption.selected = "selected";
//     } else if (select.name === "to" && currCode === "INR") {
//       newOption.selected = "selected";
//     }
//     select.append(newOption);
//   }

//   select.addEventListener("change", (evt) => {
//     updateFlag(evt.target);
//   });
// }

// const updateExchangeRate = async () => {
//   let amount = document.querySelector(".amount input");
//   let amtVal = amount.value;
//   if (amtVal === "" || amtVal < 1) {
//     amtVal = 1;
//     amount.value = "1";
//   }
//   const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//   let response = await fetch(URL);
//   let data = await response.json();
//   let rate = data[toCurr.value.toLowerCase()];

//   let finalAmount = amtVal * rate;
//   msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
// };

// const updateFlag = (element) => {
//   let currCode = element.value;
//   let countryCode = countryList[currCode];
//   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//   let img = element.parentElement.querySelector("img");
//   img.src = newSrc;
// };

// btn.addEventListener("click", (evt) => {
//   evt.preventDefault();
//   updateExchangeRate();
// });

// window.addEventListener("load", () => {
//   updateExchangeRate();
// });