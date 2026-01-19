let cartCount = 0;
const cartDisplay = document.getElementById("cartCount");

document.querySelectorAll(".book button").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    cartCount++;
    cartDisplay.textContent = cartCount;
    button.textContent = "Added ✓";
    button.disabled = true;
  });
});

const modal = document.querySelector(".modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".book").forEach((book) => {
  book.addEventListener("click", () => {
    modalTitle.textContent = book.dataset.title;
    modalDesc.textContent = book.dataset.desc;
    modalPrice.textContent = book.dataset.price;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

const canvas = document.getElementById("dust");
const ctx = canvas.getContext("2d");

let width, height;

const particles = Array.from({ length: 80 }, () => ({
  x: Math.random(),
  y: Math.random(),
  radius: Math.random() * 1.5 + 0.5,
  speed: Math.random() * 0.008 + 0.0002,
}));

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

function animate() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";

  particles.forEach((p) => {
    p.y -= p.speed;
    if (p.y < 0) p.y = 1;

    ctx.beginPath();
    ctx.arc(p.x * width, p.y * height, p.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();
