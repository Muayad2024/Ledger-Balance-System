//Ledger Balance System
import {User} from './user.js';
import {exchangeCurrency} from './CurrencyExchange.js';

const firstName = prompt("What is your First Name?");
const SecondName = prompt("What is your Second Name?");

const nullDetect = (strVal) => {
  if (strVal === null) {
    return "";
  }
  else {
    return strVal;
  }
}
const person = new User(`${nullDetect(firstName)}`, `${nullDetect(SecondName)}`);

const greeting = document.getElementById("greeting");
greeting.textContent = `Welcome ${person.fullname()}`;

const expenses = ["food", "rent", "others", "saving"];

async function calculate() {
  let total = 0;
  const salary = Number(document.getElementById("salary").value) || 0;
  
  

  for (let i = 0; i < expenses.length; i++) {
    const val = Number(document.getElementById(expenses[i]).value) || 0;
    total += val;
  }
  const balance = salary - total;
  const percent = (balance / salary) * 100;
 
  const result = document.getElementById("result");
  const currency = document.getElementById("currency");
  const rate = await exchangeCurrency(currency.value, "MYR");
  if (currency.value === "MYR") {
    result.textContent = `Net Balance: ${balance} MYR (${percent.toFixed(1) + '%'} of income)`;
    result.removeAttribute("hidden");
  }
  else {
    result.textContent = `Net Balance: ${(balance/rate).toFixed(1)} ${currency.value} (${percent.toFixed(1) + '%'} of income)`;

    result.removeAttribute("hidden");
  }
  
  

  result.style.backgroundColor = balance >= 0 ? "#d4edda" : "#f8d7da";
  document.body.style.backgroundColor = balance >= 0 ? "#09b932" : "#e60f21";
  result.style.color = balance >= 0 ? "#155724" : "#721c24";
}

const calculateBtn = document.getElementById("calculateBtn");
calculateBtn.addEventListener("click", calculate);
