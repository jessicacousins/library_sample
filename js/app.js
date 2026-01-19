let cartCount = 0;
const cartDisplay = document.getElementById("cartCount");

document.querySelectorAll(".book button").forEach(btn => {
  btn.addEventListener("click", () => {
    cartCount++;
    cartDisplay.textContent = cartCount;
    btn.textContent = "Added ✓";
    btn.disabled = true;
  });
});
