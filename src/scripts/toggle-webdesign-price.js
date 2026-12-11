const toggleInputs = document.querySelectorAll(".switch-wrapper input");
const oneTimeInput = document.getElementById("one-time");
const monthlyInput = document.getElementById("monthly");
const oneTimePrice = document.getElementById("one-time-price");
const monthlyPrice = document.getElementById("monthly-price");
const oneTimeHostingDetails = document.getElementById("one-time-hosting");
const monthlyHostingDetails = document.getElementById("monthly-hosting");


oneTimeInput.addEventListener("input", () => {
  oneTimePrice.classList.remove("hidden");
  monthlyPrice.classList.add("hidden");
  oneTimeHostingDetails.classList.remove("hidden");
  monthlyHostingDetails.classList.add("hidden");
});

monthlyInput.addEventListener("input", () => {
  monthlyPrice.classList.remove("hidden");
  oneTimePrice.classList.add("hidden");
  monthlyHostingDetails.classList.remove("hidden");
  oneTimeHostingDetails.classList.add("hidden");
});
