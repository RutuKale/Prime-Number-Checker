const btn = document.getElementById("check");
const result = document.getElementById("result");

btn.addEventListener("click", () => {
  const number = document.getElementById("number").value;
  const num = parseInt(number);
  if (isNaN(num) || num < 2) {
    result.textContent = "Please enter a number greater than 1.";
    result.style.color = "red";
    return;
  }
  let isPrime = true;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
  console.log(num);
  if (isPrime) {
    result.textContent = `${num} is a Prime number`;
    result.style.color = "green";
  } else {
    result.textContent = `${num} is not a Prime number`;
    result.style.color = "red";
  }
});
